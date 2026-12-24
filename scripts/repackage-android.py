#!/usr/bin/env python3
"""Update the web engine in an existing, verified native APK and sign it again.

Use only when native code and resources are unchanged. A native change requires
the regular Gradle build. Private signing material is never written to the APK.
"""
import argparse
import json
import os
from pathlib import Path
import re
import struct
import subprocess
import tempfile
import zipfile


def manifest_version(raw, package, code, name):
    data = bytearray(raw)
    if struct.unpack_from('<H', data)[0] != 3:
        raise ValueError('Expected an Android binary XML manifest')
    strings, positions = [], []
    manifest = None
    offset = 8
    while offset < len(data):
        kind, header, size = struct.unpack_from('<HHI', data, offset)
        if size < header or offset + size > len(data):
            raise ValueError('Invalid manifest chunk')
        if kind == 1:
            count, _, flags, start, _ = struct.unpack_from('<IIIII', data, offset + 8)
            utf8 = bool(flags & 256)
            def length(at):
                if utf8:
                    n = data[at]
                    return (((n & 127) << 8) | data[at + 1], at + 2) if n & 128 else (n, at + 1)
                n = struct.unpack_from('<H', data, at)[0]
                return (((n & 32767) << 16) | struct.unpack_from('<H', data, at + 2)[0], at + 4) if n & 32768 else (n, at + 2)
            for i in range(count):
                at = offset + start + struct.unpack_from('<I', data, offset + header + 4 * i)[0]
                chars, at = length(at)
                if utf8:
                    size_bytes, at = length(at)
                else:
                    size_bytes = chars * 2
                encoding = 'utf-8' if utf8 else 'utf-16-le'
                strings.append(bytes(data[at:at + size_bytes]).decode(encoding))
                positions.append((at, size_bytes, encoding))
        elif kind == 258:
            tag = struct.unpack_from('<I', data, offset + 20)[0]
            if strings[tag] == 'manifest':
                first, width, count = struct.unpack_from('<HHH', data, offset + 24)
                manifest = {}
                for i in range(count):
                    at = offset + 16 + first + i * width
                    key = strings[struct.unpack_from('<I', data, at + 4)[0]]
                    value_type = data[at + 15]
                    value = struct.unpack_from('<I', data, at + 16)[0]
                    manifest[key] = (strings[value] if value_type == 3 else value, at, value_type, value)
        offset += size
    if not manifest or manifest['package'][0] != package:
        raise ValueError('The base APK has a different application ID')
    previous, at, value_type, _ = manifest['versionCode']
    if value_type not in (16, 17) or code <= previous:
        raise ValueError('versionCode must increase')
    struct.pack_into('<I', data, at + 16, code)
    _, _, value_type, index = manifest['versionName']
    if value_type != 3:
        raise ValueError('Use Gradle for a resource-based versionName')
    at, length_bytes, encoding = positions[index]
    encoded = name.encode(encoding)
    if len(encoded) != length_bytes or len(name) != len(strings[index]):
        raise ValueError('Use Gradle when the versionName changes length')
    data[at:at + length_bytes] = encoded
    return bytes(data)


def certificate(apksigner, apk):
    result = subprocess.check_output([str(apksigner), 'verify', '--print-certs', str(apk)], text=True)
    return re.search(r'certificate SHA-256 digest: ([0-9a-f]+)', result).group(1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for argument in ['base', 'html', 'sdk', 'keystore', 'password-file', 'output']:
        parser.add_argument('--' + argument, type=Path, required=True)
    parser.add_argument('--application-id', required=True)
    parser.add_argument('--version-code', type=int, required=True)
    parser.add_argument('--version-name', required=True)
    args = parser.parse_args()
    tools = args.sdk / 'build-tools/36.0.0'
    original_certificate = certificate(tools / 'apksigner', args.base)
    with tempfile.TemporaryDirectory(prefix='workspace-apk-') as tmp:
        tmp = Path(tmp)
        unsigned, aligned, signed = (tmp / x for x in ['unsigned.apk', 'aligned.apk', 'signed.apk'])
        found = False
        with zipfile.ZipFile(args.base) as source, zipfile.ZipFile(unsigned, 'w') as target:
            for item in source.infolist():
                if re.match(r'^META-INF/(?:MANIFEST\.MF|[^/]+\.(?:SF|RSA|DSA|EC))$', item.filename, re.I):
                    continue
                content = source.read(item)
                if item.filename == 'AndroidManifest.xml':
                    content = manifest_version(content, args.application_id, args.version_code, args.version_name)
                elif item.filename == 'assets/public/index.html':
                    content = args.html.read_bytes()
                    found = True
                target.writestr(item, content)
        if not found:
            raise ValueError('The base APK does not contain the Capacitor web engine')
        subprocess.run([str(tools / 'zipalign'), '-p', '-f', '4', str(unsigned), str(aligned)], check=True)
        env = os.environ.copy()
        env['WORKSPACE_PACKAGE_PASSWORD'] = args.password_file.read_text().strip()
        subprocess.run([str(tools / 'apksigner'), 'sign', '--ks', str(args.keystore), '--ks-key-alias', 'workspace',
                        '--ks-pass', 'env:WORKSPACE_PACKAGE_PASSWORD', '--key-pass', 'env:WORKSPACE_PACKAGE_PASSWORD',
                        '--out', str(signed), str(aligned)], env=env, check=True)
        if certificate(tools / 'apksigner', signed) != original_certificate:
            raise ValueError('The signing identity does not match the installed APK')
        with zipfile.ZipFile(signed) as result:
            if result.read('assets/public/index.html') != args.html.read_bytes():
                raise ValueError('The packaged HTML does not match the reviewed source')
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_bytes(signed.read_bytes())
        print(json.dumps({'apk': args.output.name, 'versionCode': args.version_code,
                          'applicationId': args.application_id, 'certificateSha256': original_certificate}))


if __name__ == '__main__':
    main()
