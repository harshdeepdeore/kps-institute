"""
Builds web images in public/images/ from originals in assets-source/, and writes
src/content/media.json (the photograph registry + asset manifest).
Run:  python -I scripts/source/build-images.py
"""
import json, os, sys
from PIL import Image, ImageOps

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC = os.path.join(ROOT, "assets-source")
PUB = os.path.join(ROOT, "public", "images")

UNSPLASH = {"license": "Unsplash License", "licenseUrl": "https://unsplash.com/license"}
PEXELS = {"license": "Pexels License", "licenseUrl": "https://www.pexels.com/license/"}
KPS_VIS = {
    "status": "visualisation",
    "creator": "KPS Institute of Management & Technology",
    "license": "Institutional asset (kpsinstitute.org)",
}

def u(pid, creator, user):
    return {"status": "stock", "creator": creator, "source": f"https://unsplash.com/photos/{pid}",
            "creatorUrl": f"https://unsplash.com/@{user}", **UNSPLASH}

def p(pid, creator, slug):
    return {"status": "stock", "creator": creator, "source": f"https://www.pexels.com/photo/{slug}-{pid}/", **PEXELS}

# key: (original, folder, out-name, ratio, focus, alt, subject, meta)
ASSETS = {
  "hero.main": ("kps-site/ksp6.png", "hero", "kps-building-visualisation-front.jpg", "4/5", "50% 50%",
    "Architectural visualisation of the KPS Institute building at Manjari, Pune",
    "Institute building (architectural visualisation)", {**KPS_VIS, "source": "https://kpsinstitute.org/assets/img/kps_build/ksp6.png"}),
  "hero.inset": ("stock/unsplash-LCwo5opgr9M-sanket-mishra.jpg", "students", "students-discussion-table.jpg", "4/5", "55% 50%",
    "A group of students talking together around a table", "Students in discussion",
    u("LCwo5opgr9M", "Sanket Mishra", "sanketgraphy")),
  "about.campus": ("kps-site/ksp2.png", "campus", "kps-campus-aerial-visualisation.jpg", "3/2", "50% 50%",
    "Aerial architectural visualisation of the KPS Institute campus", "Campus (architectural visualisation)",
    {**KPS_VIS, "source": "https://kpsinstitute.org/assets/img/carousel/kps/ksp2.png"}),
  "programme.mba": ("stock/pexels-40259574-molla-monir.jpg", "classrooms", "management-classroom-lecture.jpg", "4/3", "50% 40%",
    "Students listening attentively in a management classroom", "Management classroom",
    p("40259574", "Molla Monir", "diverse-group-of-university-students-in-classroom")),
  "programme.mca": ("stock/unsplash-Im_cQ6hQo10-compagnons.jpg", "infrastructure", "students-coding-workstations.jpg", "4/3", "50% 50%",
    "Students writing code at computer workstations", "Programming at workstations",
    u("Im_cQ6hQo10", "Compagnons", "sigmund")),
  "programme.bba": ("stock/pexels-40259572-molla-monir.jpg", "classrooms", "student-taking-notes.jpg", "4/3", "45% 40%",
    "A student taking notes during a classroom session", "Student taking notes",
    p("40259572", "Molla Monir", "attentive-students-in-a-classroom-setting")),
  "programme.bca": ("stock/pexels-15598638-sanket-mishra.jpg", "students", "students-laptop-collaboration.jpg", "4/3", "55% 45%",
    "Two students working together on a laptop", "Working on a laptop",
    p("15598638", "Sanket Mishra", "young-indian-photographer-is-helping-her-friend-in-the-work-she-is-doing-on-her-laptop")),
  "learning.wide": ("stock/pexels-40259557-molla-monir.jpg", "classrooms", "faculty-lecture-classroom.jpg", "21/9", "45% 55%",
    "A faculty member teaching a class of students in a modern classroom", "Lecture in progress",
    p("40259557", "Molla Monir", "interactive-classroom-session-with-engaged-students")),
  "learning.detail": ("stock/pexels-40259565-molla-monir.jpg", "classrooms", "student-attending-lecture.jpg", "4/5", "40% 40%",
    "A student following a lecture", "Student in a lecture",
    p("40259565", "Molla Monir", "focused-students-attending-classroom-lecture")),
  "learning.secondary": ("stock/pexels-39951328-swastik-arora.jpg", "events", "workshop-session.jpg", "3/2", "50% 50%",
    "A speaker leading a workshop for seated participants", "Workshop session",
    p("39951328", "Swastik Arora", "business-workshop-with-attentive-participants")),
  "facility.building": ("kps-site/ksp3.png", "campus", "kps-building-visualisation-angle.jpg", "4/5", "30% 50%",
    "Architectural visualisation of the KPS Institute building seen from the side", "Institute building (architectural visualisation)",
    {**KPS_VIS, "source": "https://kpsinstitute.org/assets/img/carousel/kps/ksp3.png"}),
  "facility.classrooms": ("stock/pexels-40259559-molla-monir.jpg", "classrooms", "modern-classroom.jpg", "4/5", "60% 50%",
    "Students seated in a bright, modern classroom", "Classroom",
    p("40259559", "Molla Monir", "modern-classroom-with-attentive-students")),
  "facility.computer-labs": ("stock/unsplash-LKySOH0mr38-haseeb-modi.jpg", "infrastructure", "computer-laboratory.jpg", "4/5", "50% 50%",
    "Students working at computers in a computer laboratory", "Computer laboratory",
    u("LKySOH0mr38", "Haseeb Modi", "haseebm")),
  "facility.library": ("stock/pexels-16504587-shantanu-kumar.jpg", "infrastructure", "library-reading.jpg", "4/5", "55% 45%",
    "A student reading among library shelves", "Library",
    p("16504587", "Shantanu Kumar", "college-student-reading-a-book-in-library")),
  "life.one": ("stock/unsplash-PHvc2fYBkt8-sunil-chandra-sharma.jpg", "students", "students-traditional-day.jpg", "4/5", "50% 40%",
    "Students in traditional Indian attire talking together outdoors", "Students in traditional attire",
    u("PHvc2fYBkt8", "Sunil Chandra Sharma", "sunilcsharma")),
  "life.two": ("stock/pexels-39006532-arto-suraj.jpg", "students", "students-campus-gathering.jpg", "3/2", "50% 55%",
    "A group of students sitting together outdoors", "Students together outdoors",
    p("39006532", "Arto Suraj", "group-of-indian-students-on-campus-bench-in-santiniketan")),
  "life.three": ("stock/unsplash-Nsu0WTct9wE-anubhav-shekhar.jpg", "students", "students-friends-portrait.jpg", "1/1", "50% 35%",
    "Four college students standing together and smiling", "Friends on campus",
    u("Nsu0WTct9wE", "Anubhav Shekhar", "_bunny_")),
  "leadership.president": ("kps-site/md.jpeg", "faculty", "president-malhari-kunjir.jpg", "4/5", "50% 30%",
    "Mr. Malhari Kunjir, President, seated at his desk", "Mr. Malhari Kunjir, President",
    {"status": "kps", "creator": "KPS Institute of Management & Technology", "license": "Institutional asset (kpsinstitute.org)",
     "source": "https://kpsinstitute.org/assets/img/about/md.jpeg", "_crop": (150, 330, 1039, 1441)}),
  "news.notice": ("kps-site/news_paper_08-09-2026.jpeg", "events", "admissions-notice-2026-09-08.jpg", "auto", "50% 50%",
    "Newspaper notice of 8 September 2026: MBA, MCA, BBA and BCA admissions against CAP vacancies, 2026–27",
    "Admissions notice", {"status": "kps", "creator": "KPS Institute of Management & Technology",
     "license": "Institutional asset (kpsinstitute.org)", "source": "https://kpsinstitute.org/assets/news_paper_08-09-2026.jpeg"}),
}

registry = {"$comment": (
  "Photograph registry and asset manifest. status: 'kps' = genuine KPS asset; 'visualisation' = KPS architectural "
  "render (always captioned as such); 'stock' = licensed stock photograph (always captioned 'Representative image'; "
  "never presented as KPS people or places); 'pending' = no image yet. Regenerate with: python -I scripts/source/build-images.py")}

for key, (orig, folder, name, ratio, focus, alt, subject, meta) in ASSETS.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, orig))).convert("RGB")
    crop = meta.pop("_crop", None)
    if crop:
        im = im.crop(crop)
    im.thumbnail((2400, 2400), Image.LANCZOS)
    os.makedirs(os.path.join(PUB, folder), exist_ok=True)
    out = os.path.join(PUB, folder, name)
    im.save(out, "JPEG", quality=84, optimize=True, progressive=True)
    entry = {"subject": subject, "folder": folder,
             "ratio": ratio if ratio != "auto" else f"{im.width}/{im.height}",
             "src": f"/images/{folder}/{name}", "width": im.width, "height": im.height,
             "alt": alt, "focus": focus, **meta, "original": f"assets-source/{orig}"}
    registry[key] = entry
    print(f"{key:24} {im.width}x{im.height} {os.path.getsize(out)//1024:5} KB  {entry['status']}")

with open(os.path.join(ROOT, "src", "content", "media.json"), "w", encoding="utf-8") as f:
    json.dump(registry, f, ensure_ascii=False, indent=2)
    f.write("\n")
