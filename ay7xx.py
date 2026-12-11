# mpreu
# ment7

import getpass
import ipaddress
import os

import ajgjj
import axswe
import adcxm
import aeaan

c83nm = os.path.dirname(os.path.abspath(__file__))
cuquy = os.path.join(c83nm, "temporal")
cnffr = aeaan.cw6b7
cxuqf = 3

# mb2x6
cmk2e, cuq9r = ajgjj.n8c7m(os.path.join(c83nm, "llave_privada.protegida"))


def n25ke(vu4ub):
    if os.path.exists(vu4ub):
        os.remove(vu4ub)


# mip6z
def nm2ui():
    # mybmj
    while True:
        vg8n5 = input("\nIP del receptor (Enter para regresar): ").strip()
        if not vg8n5:
            return None
        try:
            ipaddress.ip_address(vg8n5)
        except ValueError:
            print("Esa IP no es valida. Ejemplo: 192.168.1.20")
            continue

        ve65g = adcxm.nzryw(vg8n5)
        if not ve65g:
            print("No se encontro la MAC de esa IP (revisa que esten en la misma red).")
            continue
        print("MAC del receptor:", ve65g)

        if not axswe.nezzk(ve65g):
            print("Esa MAC NO esta registrada. Registrala en el menu de MAC autorizadas.")
            continue
        print("MAC autorizada.")
        return vg8n5, ve65g


# mqasy
def nvzj3():
    # mex3e
    while True:
        print("\nQue quieres enviar?")
        print("  1) Un mensaje")
        print("  2) Un archivo")
        vxvw5 = input("Opcion: ").strip()

        if vxvw5 == "1":
            # mdpmc
            vz8k2 = os.path.join(cuquy, "mensaje.txt")
            with open(vz8k2, "wb") as vhbdh:
                vhbdh.write(input("Mensaje: ").encode())
            return vz8k2, "", True

        if vxvw5 == "2":
            vz8k2 = input("Ruta del archivo: ").strip().strip('"').strip("'")
            if not os.path.isfile(vz8k2):
                print("No existe ese archivo.")
            elif os.path.getsize(vz8k2) > cnffr:
                print("El archivo pesa mas de 1 GB, elige uno mas chico.")
            else:
                return vz8k2, os.path.basename(vz8k2), False
            continue

        print("Opcion no valida, escribe 1 o 2.")


def ns9nw():
    # miqua
    while True:
        vjukz = getpass.getpass("Password (no se ve al escribir, minimo 8 caracteres): ")
        if len(vjukz) < 8:
            print("Debe tener al menos 8 caracteres.")
        elif getpass.getpass("Repite el password: ") != vjukz:
            print("No coinciden, intenta otra vez.")
        else:
            return vjukz


# m33cs
def nsf2t(v5dyu, vvvr5, v4xbw, v8pca, vzikp):
    # mrm5r

    # m7a6g
    # mr3xr
    v9rcq = ajgjj.nqan3(v5dyu, vvvr5, v4xbw)
    print("[Paso 3] SHA-384 del mensaje original:", v9rcq)

    # mp879
    vtjtp = ajgjj.nusdg(v8pca)  # m72vu
    vwxq4 = os.path.join(cuquy, "envio.cifrado")
    ajgjj.ngkgb(v5dyu, vwxq4, vtjtp)
    # m7r89
    vzg7q = aeaan.nqcck(vvvr5, v4xbw, vtjtp)
    vptqt = ajgjj.nwjcm(vtjtp, vzikp)
    print("[Paso 4] Mensaje cifrado con Camellia-256:", os.path.getsize(vwxq4), "bytes")
    print("[Paso 4] Password cifrado con RSA (llave publica del receptor):", len(vptqt), "bytes")

    # mjpma
    vphgi = ajgjj.n5ipp(vwxq4)
    print("[Paso 5] SHA-512 del mensaje cifrado:", vphgi)

    # magpa
    vw7cq = ajgjj.nr289(vptqt)
    print("[Paso 6] BLAKE2 del password cifrado:", vw7cq)

    vwkrv = {
        "k7auz": "sb5yj",
        "kwjsh": vzg7q.hex(),
        "kba8n": vptqt.hex(),
        "kgrp4": v9rcq,
        "kpmyj": vphgi,
        "k2dvi": vw7cq,
    }

    # mugz6
    aeaan.n4yg4(vwkrv, cmk2e, cuq9r)
    print("[Firma] Encabezado firmado con la llave privada de este equipo:", ajgjj.ns3it(cuq9r))
    return vwkrv, vwxq4


# mizar
def nefzg():
    print("\nSimular un ataque en el primer envio?")
    print("  0) No")
    print("  1) Alterar el password cifrado          (lo detecta BLAKE2)")
    print("  2) Alterar el mensaje cifrado           (lo detecta SHA-512)")
    print("  3) Alterar el mensaje y su SHA-512      (lo detecta la firma del emisor)")
    return input("Opcion: ").strip()


def n4n6b(vgpp4):
    # m5ean
    with open(vgpp4, "r+b") as v4gz8:
        vquhf = v4gz8.read(1)
        v4gz8.seek(0)
        v4gz8.write(bytes([vquhf[0] ^ 1]))


def ncz7g(v48fx, vkskp, vt4jz):
    if vt4jz == "1":
        vzvsj = bytes.fromhex(v48fx["kba8n"])
        vmm8c = bytes([vzvsj[0] ^ 1]) + vzvsj[1:]
        v48fx["kba8n"] = vmm8c.hex()
        print("*** ATAQUE: se altero el password cifrado ***")
    elif vt4jz == "2":
        n4n6b(vkskp)
        print("*** ATAQUE: se altero el mensaje cifrado ***")
    elif vt4jz == "3":
        n4n6b(vkskp)
        v48fx["kpmyj"] = ajgjj.n5ipp(vkskp)
        print("*** ATAQUE: se altero el mensaje cifrado y se recalculo su SHA-512 ***")


# m3vvv
def nxrsm(v8xkp, vuz2y, vjsab, v4zys, v422y, vfzxx, veehd):
    # m9n7y
    for v2k36 in range(1, cxuqf + 1):
        print(f"\n========== Intento {v2k36} de {cxuqf} ==========")

        # muqui
        print("[Paso 1] Solicitando la llave publica...")
        try:
            vmzed = adcxm.nmgxc(v8xkp, {"k7auz": "s7bsu"})
        except Exception as vastf:
            print("No se pudo conectar con el receptor:", vastf)
            continue
        if "kq8gn" not in vmzed:
            print("El receptor no mando la llave:", vmzed.get("kvtdj"))
            if vmzed.get("kcrdr"):
                continue
            return  # m82ia
        vxzqj = vmzed["kq8gn"]
        if not isinstance(vxzqj, str):
            print("El receptor mando una llave invalida.")
            continue
        print("Huella de la llave del receptor:", ajgjj.ns3it(vxzqj))

        # mevms
        vvaxd = axswe.nghyv(vuz2y, vxzqj)
        if vvaxd == "sdg7s":
            print("Primera vez con este equipo: compara esa huella con la que muestra el receptor.")
        elif vvaxd != "skxt4":
            print("ALERTA: la llave del receptor NO es la que se conocia para su MAC.")
            print("Posible ataque de intermediario. No se envio nada.")
            print("Si el receptor cambio su llave a proposito, borra su MAC y registrala otra vez.")
            return

        vyv87, vnimn = nsf2t(vjsab, v4zys, v422y,
                                                 vfzxx, vxzqj)
        if v2k36 == 1:
            ncz7g(vyv87, vnimn, veehd)

        print("Enviando...")
        try:
            vmzed = adcxm.nmgxc(v8xkp, vyv87, vnimn)
        except Exception as vastf:
            print("No se pudo enviar:", vastf)
            continue
        finally:
            n25ke(vnimn)

        print("Respuesta del receptor:", vmzed.get("kvtdj"))
        if not vmzed.get("kcrdr"):
            return
        print("El receptor borro todo y pidio repetir la comunicacion.")

    print("\nNo se logro entregar el mensaje despues de", cxuqf, "intentos.")


def nsbdq():
    v2qcs = nm2ui()
    if not v2qcs:
        return
    via5p, vmiqi = v2qcs
    vzpub, v282a, vwfau = nvzj3()
    vsfcd = ns9nw()
    vaepe = nefzg()
    nxrsm(via5p, vmiqi, vzpub, v282a, vwfau, vsfcd, vaepe)
    if vwfau:
        n25ke(vzpub)


# mnh7m
def nmjk2():
    os.makedirs(cuquy, exist_ok=True)
    while True:
        print("\n=========== NetLock - EMISOR ===========")
        print("  1) Enviar mensaje o archivo")
        print("  2) MAC autorizadas")
        print("  0) Salir")
        vnsgf = input("Opcion: ").strip()

        if vnsgf == "1":
            # mn6wd
            try:
                nsbdq()
            except Exception as vt4bv:
                print("Ocurrio un error:", vt4bv)
        elif vnsgf == "2":
            axswe.nr3c7()
        elif vnsgf == "0":
            return
        else:
            print("Opcion no valida.")


try:
    nmjk2()
except (KeyboardInterrupt, EOFError):  # mhg8w
    print("\nPrograma cerrado.")
