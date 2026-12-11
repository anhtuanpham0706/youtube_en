#!/usr/bin/env python3
"""T-EN44: dựng sources.md (từ manifest.json) và contact-sheet-raw.jpg cho tập 4."""
import json, os, glob
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, 'public/en-ep04-sears/raw')
man = json.load(open(os.path.join(ROOT, 'research/en-01/ep04-sears-homes/manifest.json')))

# báo cáo thường niên (ảnh cắt từ jp2 ProQuest, đã lưu thủ công)
REPORTS = {
 'reports/sears-annual-report-fy1932-modern-homes-dept.jpg': ('FY kết thúc 28/01/1933, tr. 2: Modern Homes lập 1911, lỗ từ 9/1931', 1933, 'sears1932'),
 'reports/sears-annual-report-fy1932-reacquired-properties.jpg': ('FY kết thúc 28/01/1933, tr. 3: 12.000 khoản vay; 420+661=1.081 căn lấy lại; 862 còn trong sổ', 1933, 'sears1932'),
 'reports/sears-annual-report-fy1933-modern-homes-curtail-934-reacquired.jpg': ('FY kết thúc 29/01/1934, tr. 3: doanh số Modern Homes 1930–33; 934 căn lấy lại', 1934, 'sears1933'),
 'reports/sears-annual-report-fy1934-11-million-liquidated.jpg': ('FY kết thúc 29/01/1935, tr. 3: 11 triệu USD thế chấp thanh lý, bộ phận đóng', 1935, 'sears1934'),
 'reports/sears-annual-report-fy1935-repossessed-properties-holc.jpg': ('FY kết thúc 29/01/1936, tr. 2: repossessed, MetLife, HOLC', 1936, 'sears1935'),
}
out = ['# Sổ nguồn tư liệu B1: tập 4 nhà Sears (T-EN44)\n']
rows = []
for rel in sorted(glob.glob(RAW + '/**/*.jpg', recursive=True)):
    r = os.path.relpath(rel, RAW)
    rows.append(r)
n_img = len(rows)
out.append(f'- **Tổng:** {n_img} hình trong `public/en-ep04-sears/raw/` · 5 phim trong `film/` · loại nguồn gốc: báo cáo cổ đông Sears (ProQuest qua archive.org), catalog Sears 1911–1930, ảnh lưu trữ NARA/Commons, phim FHA/FDR Library/NARA/Prelinger.')
out.append('- Cờ: ảnh trong `reports/` còn dòng chữ ProQuest "Reproduced with permission of the copyright owner. Further reproduction prohibited without permission." (không cắt bỏ). Xem mục **Cần Claude quyết** trong báo cáo.\n')
out.append('## Hình\n\n| File | Mô tả | Năm | Nguồn gốc | URL | Giấy phép / lý do PD |\n|---|---|---|---|---|---|')
for r in rows:
    if r in REPORTS:
        d, y, it = REPORTS[r]
        out.append(f'| `{r}` | {d} | {y} | Sears annual report (ProQuest) | https://archive.org/details/searsannualreports ({it}) | **Chưa rõ**: tài liệu công ty 1933–36, không thấy gia hạn bản quyền (chưa tra Copyright Office); bản scan có ghi chú ProQuest. Dùng để trích số, **không đưa lên hình khi chưa duyệt** |')
    elif r in man:
        m = man[r]
        if m['kind'] == 'catalog':
            lic = 'PD: xuất bản ở Mỹ ' + str(m['year']) + (' (1930 vào PD từ 01/01/2026)' if m['year'] == 1930 else ' (trước 1931)')
            out.append(f"| `{r}` | {m['desc']} | {m['year']} | {m['title']}, leaf n{m['leaf']} | {m['url']} | {lic} |")
        else:
            out.append(f"| `{r}` | {m['desc']} | {m['date']} | {m['title']} | {m['url']} | {m['license']}; tác giả: {m['author'] or '(không ghi)'}; {m['credit']} |")
    else:
        out.append(f'| `{r}` | (chưa có dòng) | | | | |')
out.append('\n## Phim (`public/en-ep04-sears/film/`)\n\n| File | Phim | Năm | URL | Giấy phép / lý do PD | Đúng sự kiện? |\n|---|---|---|---|---|---|')
films = [
 ('better-housing-news-flashes-7-1935.mp4','Better Housing News Flashes No. 7 (FHA, Luật Nhà ở Quốc gia)','1935','https://archive.org/details/BetterHo1935','Prelinger/PD (archive.org ghi publicdomain); phim quảng bá của chính phủ liên bang. 1935 > 1930: lý do = tài liệu chính phủ, **Claude kiểm**','Minh họa 1935 (FHA thay Sears làm bên cho vay)'),
 ('fdr-great-depression-newsreels.mp4','FDR Compilation 2: Great Depression/New Deal (newsreel)','1933','https://archive.org/details/gov.fdr.257','FDR Presidential Library (NARA), CC0/PD ghi trên archive.org. Cảnh newsreel gốc có thể của hãng tin: **kiểm từng cảnh trước khi dùng**','(illustrative) Đại Suy thoái'),
 ('dti-railroad-trip-1923.mp4','A Trip on the Detroit, Toledo, and Ironton Railroad (Ford Motor Co. Collection, NARA)','1923','https://archive.org/details/fc-fc-2946','Đăng bởi National Archives; 1923 < 1931 nên PD theo năm','(illustrative) ga, toa hàng, đầu máy'),
 ('humboldt-lumber-mill-1926.mp4','Gould can 5370: Humboldt County CA lumber mill (cảnh quay 1915 và 1926)','1915–26','https://archive.org/details/0202_Gould_can_5370_Humboldt_County_California_Lumber_Mill_21_32_36_00','Prelinger Archives, trước 1931; chưa rõ xuất bản hay chưa: **Claude kiểm**','(illustrative) xưởng gỗ, không phải xưởng Sears'),
 ('housing-in-our-time-1930s.mp4','Housing in Our Time (nhà ở công, khu ổ chuột)','~1930s','https://archive.org/details/housing_in_our_time','Prelinger; nhiều khả năng phim của chính phủ (Housing Authority), **cần xác nhận**','(illustrative) nhà ở thời Suy thoái'),
]
for f in films:
    out.append(f'| `{f[0]}` | {f[1]} | {f[2]} | {f[3]} | {f[4]} | {f[5]} |')
open(os.path.join(ROOT, 'research/en-01/ep04-sears-homes/sources.md'), 'w').write('\n'.join(out) + '\n')

# contact sheet rộng 1500
W, cols, tw = 1500, 6, 240
th = 300
rowsn = (len(rows) + cols - 1) // cols
sheet = Image.new('RGB', (W, rowsn * (th + 18)), 'white')
dr = ImageDraw.Draw(sheet)
for i, r in enumerate(rows):
    im = Image.open(os.path.join(RAW, r)).convert('RGB')
    im.thumbnail((tw - 6, th - 4))
    x, y = (i % cols) * (W // cols) + 3, (i // cols) * (th + 18)
    sheet.paste(im, (x, y))
    dr.text((x, y + th + 2), r.split('/')[-1][:38], fill='black')
sheet.save(os.path.join(ROOT, 'public/en-ep04-sears/contact-sheet-raw.jpg'), quality=82)
print(n_img, sheet.size)
