"""Create a simple English PDF CV from the portfolio's verified project data."""
from pathlib import Path
from build import projects

lines = [
    "Jakub Kaleta", "Software development portfolio", "",
    "GitHub: https://github.com/J3KUB1",
    "LinkedIn: https://www.linkedin.com/in/jakub-kaleta-542169421/", "",
    "Skills", "Python, PowerShell, JavaScript, HTML, CSS, SQLite, FastAPI",
    "Windows, Linux, networking, system diagnostics", "", "Selected projects"
]
for p in projects:
    lines += [p["name"] + " - " + p["status"]["en"], p["description"]["en"]]
lines += ["", "Credentials", "Cisco Networking Academy: IT Essentials",
          "Cisco Networking Academy: CCNA Introduction to Networks"]
def literal(s):
    return s.encode("ascii","replace").decode().replace("\\","\\\\").replace("(","\\(").replace(")","\\)")
stream = ("BT /F1 11 Tf 48 790 Td 15 TL\n" +
          "\n".join("("+literal(s)+") Tj T*" for s in lines) + "\nET").encode()
objects = [b"<< /Type /Catalog /Pages 2 0 R >>",
           b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
           b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
           b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
           b"<< /Length "+str(len(stream)).encode()+b" >>\nstream\n"+stream+b"\nendstream"]
data=b"%PDF-1.4\n"
offsets=[0]
for i,obj in enumerate(objects,1):
    offsets.append(len(data))
    data += str(i).encode()+b" 0 obj\n"+obj+b"\nendobj\n"
start=len(data)
data += b"xref\n0 6\n0000000000 65535 f \n"
for offset in offsets[1:]:
    data += f"{offset:010} 00000 n \n".encode()
data += f"trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n{start}\n%%EOF\n".encode()
path=Path(__file__).parent/"assets/cv/jakub-kaleta.pdf"
path.parent.mkdir(parents=True,exist_ok=True)
path.write_bytes(data)
