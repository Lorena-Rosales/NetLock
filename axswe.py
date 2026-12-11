# m7z6b
# meutv
# mud3m
#
# mwxtu
# m4ivj
# maj35
# mrwbu

import hashlib
import json
import os
import re
import threading

import adcxm

cv2dd = os.path.join(os.path.dirname(os.path.abspath(__file__)), "macs_autorizadas.json")


def nejwg(vjwi3):
    # mfyvz
    # mdhm4
    vjwi3 = str(vjwi3).strip().upper().replace("-", ":")
    if re.fullmatch(r"([0-9A-F]{2}:){5}[0-9A-F]{2}", vjwi3):
        return vjwi3
    return None


def ne6g4():
    # maaii
    try:
        with open(cv2dd, "r") as v3hwf:
            vzg86 = json.load(v3hwf)
        return [v89iq for v89iq in vzg86 if isinstance(v89iq, dict) and nejwg(v89iq.get("kwyc4"))]
    except Exception:
        return []


def ne24x(vyuvs):
    with open(cv2dd, "w") as v63bv:
        json.dump(vyuvs, v63bv, indent=2)


_c7v9g = threading.Lock()  # m27bs


def nghyv(vtidq, vpx5y):
    # mix95
    # mtkfa
    veras = hashlib.sha256(vpx5y.encode()).hexdigest()
    with _c7v9g:
        v69cf = ne6g4()
        for vbuqg in v69cf:
            if nejwg(vbuqg["kwyc4"]) == nejwg(vtidq):
                if not vbuqg.get("kh25f"):
                    vbuqg["kh25f"] = veras
                    ne24x(v69cf)
                    return "sdg7s"
                return "skxt4" if vbuqg["kh25f"] == veras else "s6n7w"
    return "sy9a6"


def nezzk(vxm4a):
    if not vxm4a:
        return False
    for v7dir in ne6g4():
        if nejwg(v7dir["kwyc4"]) == nejwg(vxm4a):
            return True
    return False


def nivd5(v2q6a):
    # mvene
    vymja = v2q6a[:24].upper()
    return ":".join(vymja[vyug8:vyug8 + 2] for vyug8 in range(0, len(vymja), 2))


def nw8g8():
    v93qf = ne6g4()
    if not v93qf:
        print("  (no hay MAC registradas)")
    for v37uz, vsqvs in enumerate(v93qf, start=1):
        veuy2 = vsqvs.get("kh25f")
        vgub7 = "llave " + nivd5(veuy2) if veuy2 else "llave aun no conocida"
        print(f"  {v37uz}) {vsqvs.get('kpmu6', '')}  -  {vsqvs['kwyc4']}  ({vgub7})")


def nr3c7():
    while True:
        print("\n----- MAC autorizadas -----")
        print("  1) Ver registradas")
        print("  2) Registrar una MAC")
        print("  3) Borrar una MAC")
        print("  4) Ver las MAC de esta PC")
        print("  0) Regresar")
        vrqyv = input("Opcion: ").strip()

        if vrqyv == "1":
            nw8g8()

        elif vrqyv == "2":
            vanxk = input("Nombre del equipo (ej. Profe): ").strip()
            v6n6r = nejwg(input("MAC (ej. AA-BB-CC-DD-EE-FF): "))
            if not v6n6r:
                print("Esa MAC no es valida.")
            elif nezzk(v6n6r):
                print("Esa MAC ya estaba registrada.")
            else:
                vc8a9 = ne6g4()
                vc8a9.append({"kpmu6": vanxk, "kwyc4": v6n6r})
                ne24x(vc8a9)
                print("MAC registrada.")

        elif vrqyv == "3":
            vc8a9 = ne6g4()
            nw8g8()
            vnf8t = input("Numero a borrar: ").strip()
            if vnf8t.isdigit() and 1 <= int(vnf8t) <= len(vc8a9):
                vke5c = vc8a9.pop(int(vnf8t) - 1)
                ne24x(vc8a9)
                print("Se borro", vke5c["kwyc4"])
            else:
                print("Numero no valido.")

        elif vrqyv == "4":
            for vanxk, v3rb7, v6n6r in adcxm.npib4():
                print(f"  {vanxk}: IP {v3rb7}  MAC {v6n6r}")

        elif vrqyv == "0":
            return

        else:
            print("Opcion no valida.")
