# mqcba
# mc9ph
# miwug

import ctypes
import hashlib
import json
import os

from cryptography.hazmat.primitives import hashes, padding, serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.hazmat.primitives.asymmetric import padding as relleno_rsa
from cryptography.hazmat.primitives.ciphers import Cipher, modes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.decrepit.ciphers.algorithms import Camellia

cxvvf = 1024 * 1024  # mv8gv


# mxp24

def nbfwj(vyapt, v2hps):
    # m4rra
    with open(vyapt, "rb") as v24q2:
        while True:
            vuttm = v24q2.read(cxvvf)
            if not vuttm:
                break
            v2hps.update(vuttm)
    return v2hps.hexdigest()


def nqan3(vai3j, vyhiu, vkkxg):
    # muep8
    # mbpv5
    # msp65
    v5ekw = hashlib.sha384()
    v5ekw.update(json.dumps([vyhiu, vkkxg]).encode() + b"\n")
    return nbfwj(vai3j, v5ekw)


def n5ipp(vnf46):
    return nbfwj(vnf46, hashlib.sha512())


def nr289(vbjz9):
    return hashlib.blake2b(vbjz9).hexdigest()


def ns3it(v8tfk):
    # mtekq
    vwpdb = hashlib.sha256(v8tfk.encode()).hexdigest()[:24].upper()
    return ":".join(vwpdb[vvtwn:vvtwn + 2] for vvtwn in range(0, len(vwpdb), 2))


# mmysn

def nusdg(vq99y):
    # mcvd4
    # mwyki
    # mjs3k
    # mshb4
    vyvwj = os.urandom(16)
    vac4u = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=vyvwj, iterations=200_000)
    return vac4u.derive(vq99y.encode())


# m8img

def ngkgb(vwec5, vk9ij, vgznj):
    # mwy8v
    vkbjv = os.urandom(16)
    v8ank = Cipher(Camellia(vgznj), modes.CBC(vkbjv)).encryptor()
    # m76j3
    vnupu = padding.PKCS7(128).padder()

    with open(vwec5, "rb") as vffap, open(vk9ij, "wb") as vfy8j:
        vfy8j.write(vkbjv)
        while True:
            vuhuz = vffap.read(cxvvf)
            if not vuhuz:
                break
            vfy8j.write(v8ank.update(vnupu.update(vuhuz)))
        vfy8j.write(v8ank.update(vnupu.finalize()) + v8ank.finalize())


def nqzha(v92yv, v3dun, vj7mu):
    with open(v92yv, "rb") as v2vac, open(v3dun, "wb") as vvzm4:
        vnup5 = v2vac.read(16)
        vtwxa = Cipher(Camellia(vj7mu), modes.CBC(vnup5)).decryptor()
        vrfyk = padding.PKCS7(128).unpadder()  # mamwm
        while True:
            vuiza = v2vac.read(cxvvf)
            if not vuiza:
                break
            vvzm4.write(vrfyk.update(vtwxa.update(vuiza)))
        vvzm4.write(vrfyk.update(vtwxa.finalize()) + vrfyk.finalize())


def n23ek(vjeuu, vdteq):
    # m94dm
    vqacj = os.urandom(16)
    vyibs = Cipher(Camellia(vdteq), modes.CBC(vqacj)).encryptor()
    v6jz9 = padding.PKCS7(128).padder()
    return vqacj + vyibs.update(v6jz9.update(vjeuu) + v6jz9.finalize()) + vyibs.finalize()


def nf9ma(vgt7h, vrhu5):
    vus5w = Cipher(Camellia(vrhu5), modes.CBC(vgt7h[:16])).decryptor()
    vi4e8 = padding.PKCS7(128).unpadder()
    return vi4e8.update(vus5w.update(vgt7h[16:]) + vus5w.finalize()) + vi4e8.finalize()


# mjca3
# m5nrr

# m75u4
cw9w2 = relleno_rsa.OAEP(
    mgf=relleno_rsa.MGF1(algorithm=hashes.SHA256()),
    algorithm=hashes.SHA256(),
    label=None,
)


# m2qq9
# meirg
# my4st

class _tjfds(ctypes.Structure):
    _fields_ = [("cbData", ctypes.c_uint32), ("pbData", ctypes.POINTER(ctypes.c_char))]


def _nrxfj(v5msj, v82q7):
    v2vht = ctypes.create_string_buffer(v5msj, len(v5msj))
    vex3j = _tjfds(len(v5msj), ctypes.cast(v2vht, ctypes.POINTER(ctypes.c_char)))
    vrjww = _tjfds()
    vxw9z = ctypes.windll.crypt32.CryptProtectData if v82q7 else ctypes.windll.crypt32.CryptUnprotectData
    if not vxw9z(ctypes.byref(vex3j), None, None, None, None, 0, ctypes.byref(vrjww)):
        raise OSError("DPAPI no pudo procesar la llave")
    try:
        return ctypes.string_at(vrjww.pbData, vrjww.cbData)
    finally:
        ctypes.windll.kernel32.LocalFree(vrjww.pbData)


def _nve3u(vmn85):
    return _nrxfj(vmn85, True) if os.name == "nt" else vmn85


def _nii2h(v9gug):
    return _nrxfj(v9gug, False) if os.name == "nt" else v9gug


def n8c7m(vxjka):
    # m8djd
    # mxsm9
    # m9hr7
    vxhsr = os.path.join(os.path.dirname(vxjka), "llave_privada.pem")
    if os.path.exists(vxhsr):
        os.remove(vxhsr)

    try:
        with open(vxjka, "rb") as v9qkq:
            vsx9c = serialization.load_pem_private_key(_nii2h(v9qkq.read()), password=None)
    except Exception:
        vsx9c = rsa.generate_private_key(public_exponent=65537, key_size=2048)
        vhwwe = vsx9c.private_bytes(
            serialization.Encoding.PEM,
            serialization.PrivateFormat.PKCS8,
            serialization.NoEncryption(),
        )
        # m2ydn
        if os.path.exists(vxjka + ".tmp"):
            os.remove(vxjka + ".tmp")
        with os.fdopen(os.open(vxjka + ".tmp", os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "wb") as v9qkq:
            v9qkq.write(_nve3u(vhwwe))
        os.replace(vxjka + ".tmp", vxjka)
    if os.name != "nt":
        os.chmod(vxjka, 0o600)

    # mebt8
    vs236 = vsx9c.public_key().public_bytes(
        serialization.Encoding.PEM,
        serialization.PublicFormat.SubjectPublicKeyInfo,
    ).decode()
    return vsx9c, vs236


def nwjcm(vnyfq, vi774):
    vhn4b = serialization.load_pem_public_key(vi774.encode())
    return vhn4b.encrypt(vnyfq, cw9w2)


def njd3i(v2bu6, vir6x):
    return vir6x.decrypt(v2bu6, cw9w2)


# mrjhq
# m2949
# m7bme

ckptx = relleno_rsa.PSS(mgf=relleno_rsa.MGF1(hashes.SHA256()), salt_length=relleno_rsa.PSS.MAX_LENGTH)


def nybtz(vwg9w, vvgw3):
    return vvgw3.sign(vwg9w, ckptx, hashes.SHA256())


def n4j26(v8d95, vg46s, vndkk):
    try:
        vqhad = serialization.load_pem_public_key(vndkk.encode())
        vqhad.verify(vg46s, v8d95, ckptx, hashes.SHA256())
        return True
    except Exception:
        return False
