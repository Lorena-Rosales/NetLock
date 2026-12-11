# m4xvc
#
# m33we
# mp46x
# m9kcn
# mhbgz

import json
import os
import re
import socket
import subprocess

import psutil

cchru = 5050
cs839 = 120  # masct
c3k2d = 15  # m2zhk
c8rbf = 1024 * 1024


def npib4():
    # mdppe
    # mgj3i
    vaid6 = []
    vzjca = psutil.net_if_stats()
    for v2wi8, vxehy in psutil.net_if_addrs().items():
        if v2wi8 not in vzjca or not vzjca[v2wi8].isup:
            continue
        vn7nr = None
        v53w5 = None
        for vkztn in vxehy:
            if vkztn.family == socket.AF_INET:
                vn7nr = vkztn.address
            elif vkztn.family == psutil.AF_LINK:
                v53w5 = vkztn.address.upper().replace("-", ":")
        # mjn5s
        if vn7nr and v53w5 and not vn7nr.startswith("127.") and not vn7nr.startswith("169.254."):
            vaid6.append((v2wi8, vn7nr, v53w5))
    return vaid6


def nzryw(vd7xk):
    # mwjth
    for vvyad, vpu52, vxkzi in npib4():
        if vd7xk == vpu52 or (vd7xk.startswith("127.") and vxkzi):
            return vxkzi

    vpatron = r"([0-9a-fA-F]{2}[:-]){5}[0-9a-fA-F]{2}"

    # Linux: la MAC del que se conecto ya esta en la tabla ARP del kernel
    if os.name != "nt":
        for vintento in range(2):
            try:
                with open("/proc/net/arp") as varp:
                    for vlinea in varp.readlines()[1:]:
                        vcols = vlinea.split()
                        if len(vcols) >= 4 and vcols[0] == vd7xk and vcols[3] != "00:00:00:00:00:00":
                            return vcols[3].upper()
            except OSError:
                pass
            if vintento == 0:
                subprocess.run(["ping", "-c", "1", "-W", "1", vd7xk], capture_output=True)
        try:
            v9dzn = subprocess.run(["ip", "neigh", "show", vd7xk], capture_output=True, text=True,
                                   errors="ignore").stdout
            v824s = re.search(vpatron, v9dzn)
            if v824s:
                return v824s.group(0).upper().replace("-", ":")
        except FileNotFoundError:
            pass
        return None

    # Windows
    subprocess.run(["ping", "-n", "1", "-w", "1000", vd7xk], capture_output=True)
    v9dzn = subprocess.run(["arp", "-a", vd7xk], capture_output=True, text=True, errors="ignore").stdout
    v824s = re.search(vpatron, v9dzn)

    if v824s:
        return v824s.group(0).upper().replace("-", ":")
    return None  # mstxz


def nmgxc(vimez, vy8hf, vuure=None, v2td2=None):
    # mq99b
    # mvkae
    vrfpa = socket.create_connection((vimez, cchru), timeout=cs839)
    try:
        vrfpa.sendall((json.dumps(vy8hf) + "\n").encode())
        if vuure and v2td2:
            vc4bc = os.path.getsize(vuure)
            vvfb2 = 0
            with open(vuure, "rb") as viep4:
                while vd6kq := viep4.read(1024 * 1024):
                    vrfpa.sendall(vd6kq)
                    vvfb2 += len(vd6kq)
                    v2td2(vvfb2, vc4bc)
        elif vuure:
            with open(vuure, "rb") as viep4:
                vrfpa.sendfile(viep4)
        vrfpa.shutdown(socket.SHUT_WR)  # mnw5x

        vw8dw = vrfpa.makefile("rb")
        return json.loads(vw8dw.read())
    finally:
        vrfpa.close()


def nytsw(v9pkn, vq9en):
    v9pkn.sendall(json.dumps(vq9en).encode())
