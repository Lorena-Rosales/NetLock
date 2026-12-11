# mmakc
# mz37t
# mnjji
# mr7ty
# m7srm

import json
import os
import re
import tempfile
import threading
import time

import ajgjj

cqhwr = 10 * 60  # msg88
cw6b7 = 1024 * 1024 * 1024  # mhtif
c5tzs = cw6b7 + 32  # m3cii
cr5ps = 30 * 60  # mhhcg


# mfv35

def _nc85x(vnwrs):
    # mcvev
    vspgu = {vzedz: vdz85 for vzedz, vdz85 in vnwrs.items() if vzedz != "kp2vg"}
    return json.dumps(vspgu, sort_keys=True).encode()


def n4yg4(vu2zz, vqx34, vu6nx):
    # m33ee
    vu2zz["k5iri"] = vu6nx
    vu2zz["k4vnh"] = int(time.time())
    vu2zz["kxavb"] = os.urandom(16).hex()
    vu2zz["kp2vg"] = ajgjj.nybtz(_nc85x(vu2zz), vqx34).hex()
    return vu2zz


def nc2fg(vfse3):
    try:
        v2xn4 = bytes.fromhex(vfse3["kp2vg"])
        vvwck = vfse3["k5iri"]
    except Exception:
        return False
    return isinstance(vvwck, str) and ajgjj.n4j26(_nc85x(vfse3), v2xn4, vvwck)


# mcugw

def nqcck(vz3nm, vhbne, v68mr):
    # mg57y
    return ajgjj.n23ek(
        json.dumps({"ki84y": vz3nm, "kvsz6": vhbne}).encode(), v68mr)


def n2wsf(vbw5v, v8b79):
    # mdijk
    vzy4f = json.loads(ajgjj.nf9ma(vbw5v, v8b79))
    ve4ia, vz5qw = vzy4f["ki84y"], vzy4f["kvsz6"]
    if not isinstance(ve4ia, str) or not isinstance(vz5qw, bool):
        raise ValueError("nombre o tipo invalido")
    return ve4ia, vz5qw


# m22kd

class tmf5a:
    # m7e7u
    # mj2cm

    def __init__(self, v6gps):
        self._vc9j2 = v6gps
        self._vi3hx = threading.Lock()
        try:
            with open(v6gps, "r") as vfaqz:
                self._v3ca2 = {str(v63uk): int(vb2q3) for v63uk, vb2q3 in json.load(vfaqz).items()}
        except Exception:
            self._v3ca2 = {}

    def n7juv(self, ve9ec, vcuy4):
        # mtp4c
        with self._vi3hx:
            v8ssv = time.time()
            self._v3ca2 = {vrhdp: vevmp for vrhdp, vevmp in self._v3ca2.items() if v8ssv - vevmp <= 2 * cqhwr}
            if ve9ec in self._v3ca2:
                return False
            self._v3ca2[ve9ec] = vcuy4
            with open(self._vc9j2, "w") as v4xau:
                json.dump(self._v3ca2, v4xau)
            return True


def nqiwh(v243r, vr3ih, vyena, vekr7):
    # m25ya
    # mgqeh
    if not nc2fg(v243r):
        return "ALERTA: la firma del emisor no es valida (el paquete fue alterado o es falso)", True

    if vekr7(vr3ih, v243r["k5iri"]) not in ("sdg7s", "skxt4"):
        return ("ALERTA: la llave del emisor no es la que se conocia para su MAC (posible suplantacion). "
                "Si el emisor cambio su llave a proposito, borra su MAC y registrala otra vez"), False

    vbpkt = v243r.get("k4vnh")
    vy7fi = v243r.get("kxavb")
    if not isinstance(vbpkt, int) or not isinstance(vy7fi, str) or abs(time.time() - vbpkt) > cqhwr:
        return "ALERTA: el paquete esta vencido (posible repeticion) o los relojes de las PCs no coinciden", False
    if not vyena.n7juv(vy7fi, vbpkt):
        return "ALERTA: este paquete ya se habia recibido antes (ataque de repeticion)", False

    return None, None


# mea9j

class thqpb(Exception):
    pass


def na9cr(v5wpz):
    # mdjb6
    vvqrz, vqi7w = tempfile.mkstemp(prefix="paquete_", suffix=".cifrado", dir=v5wpz)
    os.close(vvqrz)
    return vqi7w, vqi7w[:-len(".cifrado")] + ".tmp"


def np8cn(vrz3m, vyyxp, vcxzk=c5tzs, vp3iz=cr5ps,
                      v2td2=None):
    # mrk9v
    v8z3m = time.time()
    vrif3 = 0
    with open(vyyxp, "wb") as vb5xh:
        while True:
            vybv2 = vrz3m.read(ajgjj.cxvvf)
            if not vybv2:
                return vrif3
            vrif3 += len(vybv2)
            if vrif3 > vcxzk:
                raise thqpb("el paquete es mas grande de lo permitido")
            if time.time() - v8z3m > vp3iz:
                raise TimeoutError("el paquete tardo demasiado en llegar")
            vb5xh.write(vybv2)
            if v2td2:
                v2td2(vrif3)


def n3cz7(vcp79, vesf8=1024 * 1024):
    # m6v4d
    vcp79.settimeout(5)
    vhwk6 = 0
    try:
        while vhwk6 < vesf8:
            vjs3i = vcp79.recv(65536)
            if not vjs3i:
                break
            vhwk6 += len(vjs3i)
    except OSError:
        pass


# m9ia8

cmc5v = {"CON", "PRN", "AUX", "NUL", *(f"COM{vafgp}" for vafgp in range(1, 10)), *(f"LPT{vdief}" for vdief in range(1, 10))}


def neten(vat7t):
    # mbusq
    # miw3b
    vat7t = re.split(r"[\\/]", str(vat7t))[-1]
    vat7t = re.sub(r'[<>:"|?*\x00-\x1f]', "_", vat7t).strip(" .")
    if vat7t.split(".")[0].upper() in cmc5v:
        vat7t = "_" + vat7t
    return vat7t[:200] or "archivo_recibido"


def nzppj(vm6n7, vpcxe, v4qwi):
    # m2drt
    vst6z, vz45f = os.path.splitext(neten(v4qwi))
    for vbver in range(0, 1000):
        vzpqr = os.path.join(vpcxe, vst6z + (f" ({vbver})" if vbver else "") + vz45f)
        try:
            if os.name == "nt":
                os.rename(vm6n7, vzpqr)  # mq2pv
            else:
                os.link(vm6n7, vzpqr)  # falla si ya existe, en vez de sobrescribir
                os.remove(vm6n7)
            return vzpqr
        except FileExistsError:
            continue
    raise OSError("no se encontro un nombre libre para guardar el archivo")
