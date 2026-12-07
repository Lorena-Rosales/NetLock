# mm4xv
# mdqgs
# m5m8x

import glob
import json
import os
import socket
import tempfile
import threading

import ajgjj
import axswe
import adcxm
import aeaan

c5k3c = os.path.dirname(os.path.abspath(__file__))
cbx32 = os.path.join(c5k3c, "recibidos")
cmbz5 = 4  # m99h8
os.makedirs(cbx32, exist_ok=True)

cv5ia, cngui = ajgjj.n8c7m(os.path.join(c5k3c, "llave_privada.protegida"))
cz4kn = aeaan.tmf5a(os.path.join(c5k3c, "ids_recibidos.json"))
cqa85 = threading.BoundedSemaphore(cmbz5)


def ny3v5(*vdwi9):
    for vaiep in vdwi9:
        if vaiep and os.path.exists(vaiep):
            os.remove(vaiep)


def nsrsq():
    # mkm5a
    for v4h6b in glob.glob(os.path.join(cbx32, "paquete_*")):
        ny3v5(v4h6b)


def ngj4z(vvpbs, vdvyy, vtzky=True):
    # mz3va
    print("  " + vvpbs)
    ny3v5(*vdvyy)
    print("  Se borraron todos los archivos recibidos")
    return {"kvtdj": vvpbs + ". Se borro todo.", "kcrdr": vtzky}


def ndwzp(vvjhf, vh7x7, vcucz, vqih4):
    vxjn5 = (vcucz, vqih4)

    # mabsz
    try:
        vpesr = bytes.fromhex(vvjhf["kwjsh"])
        v5mab = bytes.fromhex(vvjhf["kba8n"])
        vi7nc = vvjhf["kgrp4"]
        v4syh = vvjhf["kpmyj"]
        vt9u5 = vvjhf["k2dvi"]
    except Exception:
        return ngj4z("ERROR: el paquete llego danado o incompleto", vxjn5)

    # my247
    print("[Paso 9] Validando BLAKE2 del password cifrado...")
    if ajgjj.nr289(v5mab) != vt9u5:
        return ngj4z("ALERTA: COMUNICACION ALTERADA (BLAKE2 no coincide)", vxjn5)
    print("  Correcto")

    # m7bd7
    print("[Paso 11] Validando SHA-512 del mensaje cifrado...")
    if ajgjj.n5ipp(vcucz) != v4syh:
        return ngj4z("ERROR: el SHA-512 del mensaje cifrado no coincide", vxjn5)
    print("  Correcto")

    # m3p2g
    # m4c56
    print("[Firma] Validando la firma y la llave del emisor...")
    v6uv4, vtzky = aeaan.nqiwh(vvjhf, vh7x7, cz4kn, axswe.nghyv)
    if v6uv4:
        return ngj4z(v6uv4, vxjn5, vtzky)
    print("  Correcto. Llave del emisor:", ajgjj.ns3it(vvjhf["k5iri"]))

    # m6ta6
    print("[Paso 12] Descifrando el password con la llave privada RSA...")
    try:
        vp5fp = ajgjj.njd3i(v5mab, cv5ia)
    except Exception:
        return ngj4z("ERROR: el password no se pudo descifrar con esta llave privada", vxjn5)
    print("  Correcto")

    # mgykf
    print("[Paso 10] Descifrando el mensaje con Camellia...")
    try:
        vyac2, vkd33 = aeaan.n2wsf(vpesr, vp5fp)
        ajgjj.nqzha(vcucz, vqih4, vp5fp)
    except Exception:
        return ngj4z("ERROR: el mensaje no se pudo descifrar", vxjn5)
    os.remove(vcucz)
    print("  Correcto. Archivo cifrado eliminado")

    # mae4a
    print("[Paso 13] Validando SHA-384 del mensaje original...")
    # mxgzx
    if ajgjj.nqan3(vqih4, vyac2, vkd33) != vi7nc:
        return ngj4z("VULNERACION DETECTADA: el SHA-384 no coincide", vxjn5)
    print("  Correcto")

    if vkd33:
        with open(vqih4, "rb") as venp4:
            v52ez = venp4.read(10000).decode(errors="replace")
        os.remove(vqih4)
        print("  Mensaje recibido:", v52ez)
    else:
        # mhdxm
        try:
            v8dzw = aeaan.nzppj(vqih4, cbx32, vyac2)
        except OSError:
            print("  No se pudo guardar el archivo")
            ny3v5(*vxjn5)
            return {"kvtdj": "El mensaje llego integro pero no se pudo guardar", "kcrdr": False}
        print("  Archivo guardado en:", v8dzw)

    print("  ===== SISTEMA LISTO: el mensaje llego integro =====")
    return {"kvtdj": "Sistema listo, mensaje integro", "kcrdr": False}


def npn44(v9yta, vx47s):
    v8rge = vx47s[0]

    # mxui9
    vpnvm = adcxm.nzryw(v8rge)
    if not axswe.nezzk(vpnvm):
        print(f"\nConexion RECHAZADA de {v8rge} (MAC {vpnvm}): no esta registrada")
        # mf247
        aeaan.n3cz7(v9yta)
        adcxm.nytsw(v9yta, {"kvtdj": "MAC no autorizada en el receptor", "kcrdr": False})
        return

    # ma2pw
    v9yta.settimeout(adcxm.c3k2d)
    vyhv5 = v9yta.makefile("rb")
    v8pna = vyhv5.readline(adcxm.c8rbf)
    v9yta.settimeout(adcxm.cs839)
    try:
        vvbaq = json.loads(v8pna)
    except Exception:
        vvbaq = None  # md36h

    if isinstance(vvbaq, dict) and vvbaq.get("k7auz") == "s7bsu":
        print(f"\n{v8rge} (MAC {vpnvm}) pidio la llave publica")
        adcxm.nytsw(v9yta, {"kq8gn": cngui})
        return

    # mztgv
    # m86xe
    print(f"\nPaquete recibido de {v8rge} (MAC {vpnvm})")
    vrdkf, vuezr = aeaan.na9cr(cbx32)
    try:
        try:
            v6wpa = aeaan.np8cn(vyhv5, vrdkf)
        except aeaan.thqpb:
            adcxm.nytsw(v9yta, ngj4z("ERROR: el paquete es mas grande que 1 GB", (vrdkf,), False))
            return
        print("  Archivo cifrado guardado:", v6wpa, "bytes")
        if not isinstance(vvbaq, dict):
            vvbaq = {}
        adcxm.nytsw(v9yta, ndwzp(vvbaq, vpnvm, vrdkf, vuezr))
    finally:
        ny3v5(vrdkf, vuezr)  # mvqnb


def ngpih(vg8ez, v7tdn):
    # mumv4
    try:
        npn44(vg8ez, v7tdn)
    except Exception as vfabg:
        print("\nSe ignoro una conexion invalida de", v7tdn[0], "-", vfabg)
    finally:
        vg8ez.close()
        cqa85.release()


def nhdj9():
    vccug = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        vccug.bind(("0.0.0.0", adcxm.cchru))
    except OSError:
        print("El puerto", adcxm.cchru, "esta ocupado. Ya hay otro receptor abierto?")
        return
    vccug.listen()
    vccug.settimeout(1)  # mm6zr
    nsrsq()

    print("\nDatos de este equipo (daselos al emisor):")
    for v7jvj, vuhax, v6pfu in adcxm.npib4():
        print(f"  {v7jvj}: IP {vuhax}  MAC {v6pfu}")
    print("  Huella de la llave publica:", ajgjj.ns3it(cngui))
    if not axswe.ne6g4():
        print("AVISO: no hay MAC registradas, se van a rechazar todas las conexiones.")
    print("Esperando conexiones en el puerto", adcxm.cchru, "... (Ctrl+C para detener)")

    try:
        while True:
            try:
                veuzn, v692k = vccug.accept()
            except socket.timeout:
                continue  # ms272

            # mmmi4
            if not cqa85.acquire(blocking=False):
                print("\nSe rechazo una conexion de", v692k[0], "- hay demasiadas al mismo tiempo")
                veuzn.close()
                continue
            veuzn.settimeout(adcxm.cs839)
            threading.Thread(target=ngpih, args=(veuzn, v692k), daemon=True).start()
    except KeyboardInterrupt:
        print("\nReceptor detenido.")
    finally:
        vccug.close()


# mnh7m
def n5jnq():
    while True:
        print("\n=========== NetLock - RECEPTOR ===========")
        print("  1) Iniciar receptor")
        print("  2) MAC autorizadas")
        print("  0) Salir")
        vccfg = input("Opcion: ").strip()

        if vccfg == "1":
            nhdj9()
        elif vccfg == "2":
            axswe.nr3c7()
        elif vccfg == "0":
            return
        else:
            print("Opcion no valida.")


try:
    n5jnq()
except (KeyboardInterrupt, EOFError):
    print("\nPrograma cerrado.")
