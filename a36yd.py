# m4b37
# mue5e
#
# ma697
# mjh74
# m5eeq
#
# m3y72

import glob
import ipaddress
import json
import os
import shutil
import socket
import subprocess
import sys
import threading
import time
from datetime import datetime

import webview

import ajgjj
import axswe
import adcxm
import aeaan

cyqm2 = os.path.dirname(os.path.abspath(__file__))
c76uw = os.path.join(cyqm2, "interfaz")
cmx8m = os.path.join(cyqm2, "temporal")
ciwjq = os.path.join(cyqm2, "recibidos")
cej6w = os.path.join(cyqm2, "historial.json")
c7r87 = aeaan.cw6b7
cpt7n = 4  # m99h8
cqw3u = 3
cz8ds = 300  # msczh
# mpfs5
if os.name == "nt":
    c562a = os.path.join(os.environ.get("APPDATA") or os.path.expanduser("~"), "NetLock")
else:
    c562a = os.path.join(os.environ.get("XDG_DATA_HOME") or os.path.expanduser("~/.local/share"), "NetLock")

c93ea = {
    "1": "Se alteró el password cifrado",
    "2": "Se alteró el mensaje cifrado",
    "3": "Se alteró el mensaje cifrado y se recalculó su SHA-512",
}


def nc6ig(*v5cd4):
    for vq8cv in v5cd4:
        if vq8cv and os.path.exists(vq8cv):
            os.remove(vq8cv)


c84qz = ajgjj.ns3it


class t7kpr:
    # mmf87
    # m96vc

    def __init__(self):
        self._v7z82 = None
        self._vuvxm = []
        self._vsj3v = threading.Lock()
        self._vrmnp = False
        self._v4wfv = False
        self._vnd7g = None
        self._vmqfx, self._vknpc = ajgjj.n8c7m(
            os.path.join(cyqm2, "llave_privada.protegida"))
        self._vdwpe = aeaan.tmf5a(os.path.join(cyqm2, "ids_recibidos.json"))
        self._vf9kq = threading.BoundedSemaphore(cpt7n)
        self._v7d6y = self._npzsm()

    # mmdsp

    def _nmjim(self, vust2, vbkqw, v8y4t, v2bni="info", **vi8dc):
        # mgn4k
        vi8dc.update(canal=vust2, evento=vbkqw, texto=v8y4t, nivel=v2bni,
                     hora=datetime.now().strftime("%H:%M:%S"))
        with self._vsj3v:
            self._vuvxm.append(vi8dc)

    def n6fy4(self):
        # mhadv
        with self._vsj3v:
            v63ij, self._vuvxm = self._vuvxm, []
        return v63ij

    # mncp6
    # mf6va

    def _npzsm(self):
        try:
            with open(cej6w, "r", encoding="utf-8") as v9qy4:
                vva9g = json.load(v9qy4)
            return [vr8x6 for vr8x6 in vva9g if isinstance(vr8x6, dict)]
        except Exception:
            return []

    def _n2w6a(self, **vewf7):
        vewf7["k4vnh"] = datetime.now().isoformat(timespec="seconds")
        with self._vsj3v:
            self._v7d6y.append(vewf7)
            self._v7d6y = self._v7d6y[-cz8ds:]
            with open(cej6w, "w", encoding="utf-8") as var5d:
                json.dump(self._v7d6y, var5d, indent=2, ensure_ascii=False)

    def n3bni(self):
        with self._vsj3v:
            return list(self._v7d6y)

    def nqsz2(self):
        with self._vsj3v:
            self._v7d6y = []
            nc6ig(cej6w)
        return {"ok": True}

    # mwus5

    def nxy94(self):
        return {
            "equipo": socket.gethostname(),
            "puerto": adcxm.cchru,
            "interfaces": [{"kpmu6": vjtxu, "ip": vkpxx, "kwyc4": vkdmr} for vjtxu, vkpxx, vkdmr in adcxm.npib4()],
            "kh25f": c84qz(self._vknpc),
            "receptor_activo": self._v4wfv,
            "enviando": self._vrmnp,
        }

    def nh8mg(self):
        os.makedirs(ciwjq, exist_ok=True)
        try:
            if os.name == "nt":
                os.startfile(ciwjq)
            elif sys.platform == "darwin":
                subprocess.Popen(["open", ciwjq])
            else:
                subprocess.Popen(["xdg-open", ciwjq], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        except OSError as verr:
            return {"ok": False, "k9x4m": f"No se pudo abrir la carpeta: {verr}"}
        return {"ok": True}

    # mm36u

    def nwd6e(self):
        # mvphv
        return [dict(v68hz, kh25f=axswe.nivd5(v68hz["kh25f"]) if v68hz.get("kh25f") else "")
                for v68hz in axswe.ne6g4()]

    def nv4vf(self, v4h5s, vpmjd):
        vpmjd = axswe.nejwg(vpmjd)
        if not vpmjd:
            return {"ok": False, "k9x4m": "Esa MAC no es válida. Ejemplo: AA-BB-CC-DD-EE-FF"}
        if axswe.nezzk(vpmjd):
            return {"ok": False, "k9x4m": "Esa MAC ya estaba registrada"}
        vhm8s = axswe.ne6g4()
        vhm8s.append({"kpmu6": str(v4h5s).strip() or "Sin nombre", "kwyc4": vpmjd})
        axswe.ne24x(vhm8s)
        self._nmjim("macs", "registro", f"MAC {vpmjd} registrada", "ok")
        return {"ok": True, "macs": self.nwd6e()}

    def n8uj2(self, vgdig):
        vgdig = axswe.nejwg(vgdig)
        vap28 = [vviey for vviey in axswe.ne6g4() if axswe.nejwg(vviey["kwyc4"]) != vgdig]
        axswe.ne24x(vap28)
        self._nmjim("macs", "borrado", f"MAC {vgdig} eliminada de la lista (y la llave que se conocía de ella)", "info")
        return {"ok": True, "macs": self.nwd6e()}

    # mbtew

    def ng4v2(self, vhitc):
        # m9xv2
        vhitc = str(vhitc).strip()
        try:
            ipaddress.ip_address(vhitc)
        except ValueError:
            return {"ok": False, "k9x4m": "Esa IP no es válida. Ejemplo: 192.168.1.20"}
        v9jjp = adcxm.nzryw(vhitc)
        if not v9jjp:
            return {"ok": False, "k9x4m": "No se encontró la MAC de esa IP. Revisa que estén en la misma red."}
        return {"ok": True, "ip": vhitc, "kwyc4": v9jjp, "autorizada": axswe.nezzk(v9jjp)}

    def n39s5(self):
        vud6z = self._v7z82.create_file_dialog(webview.FileDialog.OPEN)
        if not vud6z:
            return None
        vbjj2 = vud6z[0]
        return {"k6pku": vbjj2, "kpmu6": os.path.basename(vbjj2), "tamano": os.path.getsize(vbjj2)}

    def n6msi(self, vqand, vjbfz):
        # mjpb4
        vvqsw = self._v7z82.create_file_dialog(webview.FileDialog.SAVE, save_filename=vqand)
        if isinstance(vvqsw, (list, tuple)):
            vvqsw = vvqsw[0] if vvqsw else None
        if not vvqsw:
            return {"ok": False, "k9x4m": "No se guardó"}
        with open(vvqsw, "w", encoding="utf-8") as vy33g:
            vy33g.write(vjbfz)
        return {"ok": True, "k6pku": vvqsw}

    def _nanqt(self, vphus, v9b6r=None):
        # m9vjr
        vgax7 = [0.0]

        def vqr2r(vv2ry, v7pf5=v9b6r):
            vxtd2 = time.time()
            if vxtd2 - vgax7[0] >= 0.25 or (v7pf5 and vv2ry >= v7pf5):
                vgax7[0] = vxtd2
                self._nmjim(vphus, "progreso", f"{vv2ry:,} bytes", kdhap=vv2ry, total=v7pf5)
        return vqr2r

    def nvyc9(self, v58fe):
        # mm6e8
        # mm9it
        if self._vrmnp:
            return {"ok": False, "k9x4m": "Ya hay un envío en curso"}

        v2jm5 = self.ng4v2(v58fe.get("ip", ""))
        if not v2jm5["ok"]:
            return v2jm5
        if not v2jm5["autorizada"]:
            return {"ok": False, "k9x4m": f"La MAC {v2jm5['kwyc4']} no está registrada. Regístrala en MAC autorizadas."}

        vvhh5 = str(v58fe.get("password", ""))
        if len(vvhh5) < 8:
            return {"ok": False, "k9x4m": "El password debe tener al menos 8 caracteres"}

        # mnpzr
        if v58fe.get("modo") == "archivo":
            vakpb = str(v58fe.get("k6pku", ""))
            if not os.path.isfile(vakpb):
                return {"ok": False, "k9x4m": "No existe ese archivo"}
            if os.path.getsize(vakpb) > c7r87:
                return {"ok": False, "k9x4m": "El archivo pesa más de 1 GB, elige uno más chico"}
            vdnxh = (vakpb, os.path.basename(vakpb), False)
        else:
            vz2ii = str(v58fe.get("k9x4m", ""))
            if not vz2ii.strip():
                return {"ok": False, "k9x4m": "Escribe el mensaje que quieres enviar"}
            # mdpmc
            os.makedirs(cmx8m, exist_ok=True)
            vakpb = os.path.join(cmx8m, "mensaje_interfaz.txt")
            with open(vakpb, "wb") as vtts5:
                vtts5.write(vz2ii.encode())
            vdnxh = (vakpb, "", True)

        vkjjj = str(v58fe.get("ataque", "0"))
        self._vrmnp = True
        threading.Thread(target=self._nxpfy,
                         args=(v2jm5["ip"], v2jm5["kwyc4"], *vdnxh, vvhh5, vkjjj),
                         daemon=True).start()
        return {"ok": True}

    def _nu2sn(self, vxigi, vswsu, vums5, v9w4w=None):
        v6djx = {"ok": "ok", "error": "error"}.get(vswsu, "info")
        self._nmjim("envio", "paso", vums5, v6djx, kz2cx=vxigi, kvtdj=vswsu, valor=v9w4w)

    def _nxpfy(self, vn69y, vib7m, vxkns, v2e7q, vwncx, vb8tr, v3v52):
        # m9n7y
        vm44g = time.time()
        vxnhw = os.path.getsize(vxkns)
        vgtky = False
        vyyjv = 0
        vai4h = 0
        vm87e = f"No se logró entregar el mensaje después de {cqw3u} intentos"
        try:
            for vai4h in range(1, cqw3u + 1):
                self._nmjim("envio", "intento", f"Intento {vai4h} de {cqw3u} hacia {vn69y}",
                             intento=vai4h, maximo=cqw3u)
                # mm62r
                vtwqw = self._nj6nn(vn69y, vib7m, vxkns, v2e7q, vwncx, vb8tr,
                                             v3v52 if vai4h == 1 else "0")
                if vtwqw is None:
                    continue  # mw9cm
                if vtwqw.get("kcrdr"):
                    vyyjv += 1
                    self._nmjim("envio", "reenvio", "El receptor borró todo y pidió repetir la comunicación", "alerta")
                    continue
                vm87e = vtwqw.get("kvtdj", "Sin respuesta del receptor")
                vgtky = vm87e.startswith("Sistema listo")
                break
        except Exception as vfpzq:
            vm87e = f"Ocurrió un error: {vfpzq}"
        finally:
            if vwncx:
                nc6ig(vxkns)
            self._vrmnp = False

        self._n2w6a(rol="enviado", k7auz="texto" if vwncx else "archivo", kpmu6=v2e7q,
                        kdhap=vxnhw, ip=vn69y, kwyc4=vib7m, resultado="ok" if vgtky else "fallo",
                        paso_fallo=None, intentos=vai4h, alteraciones=vyyjv,
                        detalle=vm87e, duracion=round(time.time() - vm44g, 2))
        self._nmjim("envio", "fin", vm87e, "ok" if vgtky else "error",
                     ok=vgtky, intentos=vai4h, alteraciones=vyyjv)

    def _nj6nn(self, v2dtc, vq444, vncie, vsytd, v6j6e, vcjhf, vdvy9):
        # m7hny

        # muqui
        self._nu2sn(1, "activo", "Solicitando la llave pública del receptor…")
        try:
            vq6fe = adcxm.nmgxc(v2dtc, {"k7auz": "s7bsu"})
        except Exception as vjabi:
            self._nu2sn(1, "error", f"No se pudo conectar con el receptor: {vjabi}")
            return None
        if "kq8gn" not in vq6fe:
            self._nu2sn(1, "error", f"El receptor no mandó la llave: {vq6fe.get('kvtdj')}")
            return vq6fe  # m82ia
        v2xw2 = vq6fe["kq8gn"]
        if not isinstance(v2xw2, str):
            self._nu2sn(1, "error", "El receptor mandó una llave inválida")
            return None

        # m6xbr
        v6eu2 = axswe.nghyv(vq444, v2xw2)
        if v6eu2 not in ("sdg7s", "skxt4"):
            vmnfr = ("ALERTA: la llave del receptor NO es la que se conocía para su MAC (posible ataque de "
                       "intermediario). No se envió nada. Si el receptor cambió su llave a propósito, "
                       "quita su MAC y regístrala otra vez")
            self._nu2sn(1, "error", vmnfr, c84qz(v2xw2))
            return {"kvtdj": vmnfr, "kcrdr": False}
        if v6eu2 == "sdg7s":
            self._nu2sn(1, "ok", "Llave recibida por PRIMERA vez: compara la huella con la del receptor",
                             c84qz(v2xw2))
        else:
            self._nu2sn(1, "ok", "Llave pública RSA-2048 recibida (es la que se conocía)", c84qz(v2xw2))

        # m8mc3
        vum93 = os.path.getsize(vncie)
        v8ja5 = "Mensaje de texto" if v6j6e else vsytd
        self._nu2sn(2, "ok", f"{v8ja5} · {vum93:,} bytes")

        # m7a6g
        self._nu2sn(3, "activo", "Calculando SHA-384 del original…")
        # mr3xr
        vbb2g = ajgjj.nqan3(vncie, vsytd, v6j6e)
        self._nu2sn(3, "ok", "SHA-384 del mensaje original", vbb2g)

        # mp879
        self._nu2sn(4, "activo", "Derivando la llave con PBKDF2 y cifrando con Camellia-256…")
        vcnxv = ajgjj.nusdg(vcjhf)  # m72vu
        va997 = os.path.join(cmx8m, "envio_interfaz.cifrado")
        ajgjj.ngkgb(vncie, va997, vcnxv)
        # m7r89
        v7a7u = aeaan.nqcck(vsytd, v6j6e, vcnxv)
        veejn = ajgjj.nwjcm(vcnxv, v2xw2)
        self._nu2sn(4, "ok", f"Mensaje cifrado con Camellia-256 ({os.path.getsize(va997):,} bytes) "
                                  f"y llave cifrada con RSA ({len(veejn)} bytes)")

        # mjpma
        self._nu2sn(5, "activo", "Calculando SHA-512 del cifrado…")
        vv6ip = ajgjj.n5ipp(va997)
        self._nu2sn(5, "ok", "SHA-512 del mensaje cifrado", vv6ip)

        # magpa
        ve75w = ajgjj.nr289(veejn)
        self._nu2sn(6, "ok", "BLAKE2 del password cifrado", ve75w)

        v6tb5 = {
            "k7auz": "sb5yj",
            "kwjsh": v7a7u.hex(),
            "kba8n": veejn.hex(),
            "kgrp4": vbb2g,
            "kpmyj": vv6ip,
            "k2dvi": ve75w,
        }

        # mugz6
        aeaan.n4yg4(v6tb5, self._vmqfx, self._vknpc)
        self._nu2sn("firma", "ok", "Encabezado firmado con la llave privada de este equipo",
                         c84qz(self._vknpc))
        self._nxvf6(v6tb5, va997, vdvy9)

        self._nu2sn(7, "activo", f"Enviando {os.path.getsize(va997):,} bytes cifrados a {v2dtc}…")
        try:
            vq6fe = adcxm.nmgxc(v2dtc, v6tb5, va997, self._nanqt("envio"))
        except Exception as vjabi:
            self._nu2sn(7, "error", f"No se pudo enviar: {vjabi}")
            return None
        finally:
            nc6ig(va997)

        vmfzx = vq6fe.get("kvtdj", "Sin respuesta")
        self._nu2sn(7, "error" if vq6fe.get("kcrdr") else "ok", f"Respuesta del receptor: {vmfzx}")
        return vq6fe

    def _nxvf6(self, vgb5v, vus3y, vq2hn):
        # m8ivv
        if vq2hn not in c93ea:
            return
        if vq2hn == "1":
            v6w7c = bytes.fromhex(vgb5v["kba8n"])
            vgb5v["kba8n"] = (bytes([v6w7c[0] ^ 1]) + v6w7c[1:]).hex()
        else:
            with open(vus3y, "r+b") as vqhmg:
                vgzhe = vqhmg.read(1)
                vqhmg.seek(0)
                vqhmg.write(bytes([vgzhe[0] ^ 1]))
            if vq2hn == "3":
                vgb5v["kpmyj"] = ajgjj.n5ipp(vus3y)
        self._nmjim("envio", "ataque", f"ATAQUE SIMULADO: {c93ea[vq2hn]}", "alerta", ataque=vq2hn)

    # m7kif

    def n65f9(self):
        if self._v4wfv:
            return {"ok": True}
        vgzyn = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        try:
            vgzyn.bind(("0.0.0.0", adcxm.cchru))
        except OSError:
            vgzyn.close()
            return {"ok": False, "k9x4m": f"El puerto {adcxm.cchru} está ocupado. ¿Ya hay otro receptor abierto?"}
        vgzyn.listen()
        vgzyn.settimeout(1)  # m6wa5
        os.makedirs(ciwjq, exist_ok=True)
        # mkm5a
        nc6ig(*glob.glob(os.path.join(ciwjq, "paquete_*")))

        self._v4wfv = True
        self._vnd7g = threading.Thread(target=self._nfw8k, args=(vgzyn,), daemon=True)
        self._vnd7g.start()
        self._nmjim("recepcion", "estado", f"Receptor escuchando en el puerto {adcxm.cchru}", "ok", kfhm6=True)
        if not axswe.ne6g4():
            self._nmjim("recepcion", "aviso", "No hay MAC registradas: se van a rechazar todas las conexiones", "alerta")
        return {"ok": True}

    def ngpja(self):
        self._v4wfv = False
        if self._vnd7g:
            self._vnd7g.join(timeout=3)  # m7sdc
            self._vnd7g = None
        return {"ok": True}

    def _nfw8k(self, v7ncb):
        try:
            while self._v4wfv:
                try:
                    vqg2u, vifi5 = v7ncb.accept()
                except socket.timeout:
                    continue  # m8wps
                # mmmi4
                if not self._vf9kq.acquire(blocking=False):
                    self._nmjim("recepcion", "invalida",
                                 f"Se rechazó una conexión de {vifi5[0]}: hay demasiadas al mismo tiempo", "alerta")
                    vqg2u.close()
                    continue
                vqg2u.settimeout(adcxm.cs839)
                threading.Thread(target=self._n75q7, args=(vqg2u, vifi5), daemon=True).start()
        finally:
            v7ncb.close()
            self._v4wfv = False
            self._nmjim("recepcion", "estado", "Receptor detenido", "info", kfhm6=False)

    def _n75q7(self, vahin, vmiwr):
        # mumv4
        try:
            self._n58c2(vahin, vmiwr)
        except Exception as vz99w:
            self._nmjim("recepcion", "invalida", f"Se ignoró una conexión inválida de {vmiwr[0]}: {vz99w}", "alerta")
        finally:
            vahin.close()
            self._vf9kq.release()

    def _n58c2(self, vvsa6, ve45g):
        vt8ee = ve45g[0]

        # mxui9
        vqewj = adcxm.nzryw(vt8ee)
        if not axswe.nezzk(vqewj):
            self._nmjim("recepcion", "rechazo", f"Conexión RECHAZADA de {vt8ee} (MAC {vqewj}): no está registrada",
                         "error", ip=vt8ee, kwyc4=vqewj)
            # mf247
            aeaan.n3cz7(vvsa6)
            adcxm.nytsw(vvsa6, {"kvtdj": "MAC no autorizada en el receptor", "kcrdr": False})
            self._n2w6a(rol="recibido", k7auz="", kpmu6="", kdhap=0, ip=vt8ee, kwyc4=vqewj, resultado="rechazado",
                            paso_fallo=None, intentos=1, detalle="MAC no autorizada", duracion=0)
            return

        # ma2pw
        vvsa6.settimeout(adcxm.c3k2d)
        vafwr = vvsa6.makefile("rb")
        vgwcs = vafwr.readline(adcxm.c8rbf)
        vvsa6.settimeout(adcxm.cs839)
        try:
            vkwq8 = json.loads(vgwcs)
        except Exception:
            vkwq8 = None  # m7ir8

        if isinstance(vkwq8, dict) and vkwq8.get("k7auz") == "s7bsu":
            self._nmjim("recepcion", "llave", f"{vt8ee} (MAC {vqewj}) pidió la llave pública", ip=vt8ee, kwyc4=vqewj)
            adcxm.nytsw(vvsa6, {"kq8gn": self._vknpc})
            return

        # mztgv
        # m86xe
        vbkzy = time.time()
        self._nmjim("recepcion", "sb5yj", f"Paquete recibido de {vt8ee} (MAC {vqewj})", ip=vt8ee, kwyc4=vqewj)
        vhw8c = aeaan.na9cr(ciwjq)
        try:
            try:
                vpa7h = aeaan.np8cn(vafwr, vhw8c[0], v2td2=self._nanqt("recepcion"))
            except aeaan.thqpb:
                v9rdr, v42ab = self._n76p2(None, "ERROR: el paquete es más grande que 1 GB",
                                                  {"k7auz": "", "kpmu6": ""}, vhw8c, vtzky=False)
                adcxm.nytsw(vvsa6, v9rdr)
                self._n2w6a(rol="recibido", kdhap=0, ip=vt8ee, kwyc4=vqewj, intentos=1,
                                detalle=v9rdr["kvtdj"], duracion=round(time.time() - vbkzy, 2), **v42ab)
                return
            self._nmjim("recepcion", "guardado", f"Archivo cifrado guardado: {vpa7h:,} bytes", kdhap=vpa7h)

            v9rdr, v42ab = self._npmwt(vkwq8 if isinstance(vkwq8, dict) else {}, vqewj, vhw8c)
            adcxm.nytsw(vvsa6, v9rdr)
            self._n2w6a(rol="recibido", kdhap=vpa7h, ip=vt8ee, kwyc4=vqewj, intentos=1,
                            detalle=v9rdr["kvtdj"], duracion=round(time.time() - vbkzy, 2), **v42ab)
        finally:
            nc6ig(*vhw8c)  # mvqnb

    def _nfxxc(self, v9dbz, v9h4e, vt2sk, v4if6=None, **vnfk2):
        # mvrk8
        v4at9 = {"ok": "ok", "error": "error"}.get(v9h4e, "info")
        self._nmjim("recepcion", "paso", vt2sk, v4at9, kz2cx=v9dbz, kvtdj=v9h4e, valor=v4if6, **vnfk2)

    def _n76p2(self, vabkr, v8yee, vhts2, vxag7, vtzky=True, **vufwz):
        # mcg8i
        self._nfxxc(vabkr, "error", v8yee, **vufwz)
        nc6ig(*vxag7)
        vfqt8 = ". Se borró todo y se pidió reenviar." if vtzky else ". Se borró todo."
        self._nmjim("recepcion", "fin", v8yee + vfqt8, "error", ok=False, kz2cx=vabkr)
        vhts2.update(resultado="alterado" if vabkr else "fallo", paso_fallo=vabkr)
        return {"kvtdj": v8yee + ". Se borro todo.", "kcrdr": vtzky}, vhts2

    def _npmwt(self, veequ, veuvk, v7bbq):
        # mpqwg
        vita4, vc3jy = v7bbq
        v9z8p = {"k7auz": "", "kpmu6": "", "resultado": "ok", "paso_fallo": None}

        # mabsz
        try:
            vsnjt = bytes.fromhex(veequ["kwjsh"])
            v3fsv = bytes.fromhex(veequ["kba8n"])
            v42zq = veequ["kgrp4"]
            vui7f = veequ["kpmyj"]
            v68ez = veequ["k2dvi"]
        except Exception:
            return self._n76p2(None, "ERROR: el paquete llegó dañado o incompleto", v9z8p, v7bbq)

        # m78rf
        self._nfxxc(9, "activo", "Validando BLAKE2 del password cifrado…")
        vmp95 = ajgjj.nr289(v3fsv)
        if vmp95 != v68ez:
            return self._n76p2(9, "ALERTA: COMUNICACIÓN ALTERADA (BLAKE2 no coincide)", v9z8p, v7bbq,
                               esperado=v68ez, calculado=vmp95)
        self._nfxxc(9, "ok", "BLAKE2 correcto", v68ez, esperado=v68ez, calculado=vmp95)

        # mpa6w
        self._nfxxc(11, "activo", "Validando SHA-512 del mensaje cifrado…")
        vmp95 = ajgjj.n5ipp(vita4)
        if vmp95 != vui7f:
            return self._n76p2(11, "ERROR: el SHA-512 del mensaje cifrado no coincide", v9z8p, v7bbq,
                               esperado=vui7f, calculado=vmp95)
        self._nfxxc(11, "ok", "SHA-512 correcto", vui7f, esperado=vui7f, calculado=vmp95)

        # mjfsf
        # m4c56
        self._nfxxc("firma", "activo", "Validando la firma y la llave del emisor…")
        vm3iw, vtzky = aeaan.nqiwh(veequ, veuvk, self._vdwpe, axswe.nghyv)
        if vm3iw:
            return self._n76p2("firma", vm3iw, v9z8p, v7bbq, vtzky)
        self._nfxxc("firma", "ok", "Firma correcta: el paquete es de un emisor conocido y no es repetido",
                             c84qz(veequ["k5iri"]))

        # mpbiv
        self._nfxxc(12, "activo", "Descifrando el password con la llave privada RSA…")
        try:
            vqn3n = ajgjj.njd3i(v3fsv, self._vmqfx)
        except Exception:
            return self._n76p2(12, "ERROR: el password no se pudo descifrar con esta llave privada", v9z8p, v7bbq)
        self._nfxxc(12, "ok", "Llave de Camellia recuperada con RSA")

        # mgfx4
        self._nfxxc(10, "activo", "Descifrando el mensaje con Camellia…")
        try:
            vnm76, vpj9h = aeaan.n2wsf(vsnjt, vqn3n)
            ajgjj.nqzha(vita4, vc3jy, vqn3n)
        except Exception:
            return self._n76p2(10, "ERROR: el mensaje no se pudo descifrar", v9z8p, v7bbq)
        os.remove(vita4)
        v9z8p.update(k7auz="texto" if vpj9h else "archivo", kpmu6=vnm76)
        self._nfxxc(10, "ok", "Mensaje descifrado. Archivo cifrado eliminado")

        # mfiuq
        self._nfxxc(13, "activo", "Validando SHA-384 del mensaje original…")
        # mxgzx
        vmp95 = ajgjj.nqan3(vc3jy, vnm76, vpj9h)
        if vmp95 != v42zq:
            return self._n76p2(13, "VULNERACIÓN DETECTADA: el SHA-384 no coincide", v9z8p, v7bbq,
                               esperado=v42zq, calculado=vmp95)
        self._nfxxc(13, "ok", "SHA-384 correcto: el mensaje llegó íntegro", v42zq,
                             esperado=v42zq, calculado=vmp95)

        if vpj9h:
            with open(vc3jy, "rb") as vz8yy:
                vd64p = vz8yy.read(10000).decode(errors="replace")
            os.remove(vc3jy)
            self._nmjim("recepcion", "fin", "Mensaje recibido íntegro", "ok", ok=True, k9x4m=vd64p)
        else:
            # mhdxm
            try:
                vyb7x = aeaan.nzppj(vc3jy, ciwjq, vnm76)
            except OSError:
                nc6ig(*v7bbq)
                self._nmjim("recepcion", "fin", "Llegó íntegro pero no se pudo guardar", "error", ok=False, kz2cx=None)
                v9z8p.update(resultado="fallo")
                return {"kvtdj": "El mensaje llego integro pero no se pudo guardar", "kcrdr": False}, v9z8p
            self._nmjim("recepcion", "fin", f"Archivo recibido íntegro: {os.path.basename(vyb7x)}", "ok", ok=True,
                         archivo=os.path.basename(vyb7x), k6pku=vyb7x, kdhap=os.path.getsize(vyb7x))

        # ma2jc
        return {"kvtdj": "Sistema listo, mensaje integro", "kcrdr": False}, v9z8p


def neae8():
    # mi3ad
    # mtiun
    shutil.rmtree(os.path.join(c562a, "EBWebView", "Default", "Cache"), ignore_errors=True)  # Windows
    shutil.rmtree(os.path.join(c562a, "cache"), ignore_errors=True)  # Linux


def nvnqk():
    # versiones anteriores guardaban los datos de la ventana en ~/NetLock en Linux
    vviejo = os.path.join(os.path.expanduser("~"), "NetLock")
    if os.name != "nt" and os.path.isdir(vviejo) and not os.path.exists(c562a):
        os.makedirs(os.path.dirname(c562a), exist_ok=True)
        shutil.move(vviejo, c562a)
    os.makedirs(cmx8m, exist_ok=True)
    os.makedirs(ciwjq, exist_ok=True)
    neae8()
    vpyac = t7kpr()
    vpyac._v7z82 = webview.create_window(
        "NetLock", os.path.join(c76uw, "index.html"), js_api=vpyac,
        width=1380, height=880, min_size=(1100, 720), background_color="#F6F7F3",
    )
    # m7cs9
    webview.start(private_mode=False, storage_path=c562a)
    vpyac.ngpja()


if __name__ == "__main__":
    nvnqk()
