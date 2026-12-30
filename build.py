import json, base64, pathlib
root = pathlib.Path.home()/"workspace/class-activities-blood"
wasm = base64.b64encode((root/"classact_blood.wasm").read_bytes()).decode()
qb = json.load(open("/tmp/classact-orig/activities/questions_bank.json"))["بنك الأسئلة"]
bank = {}
for c in qb:
    bank[c["الصف"]] = [[q["السؤال"], [q["الخيارات"][k] for k in "ABCD"], "ABCD".index(q["الإجابة الصحيحة"])] for q in c["الأسئلة"]]
bank_js = json.dumps(bank, ensure_ascii=False, separators=(",",":"))
html = (root/"template.html").read_text().replace("__WASM_B64__", wasm).replace("__BANK__", bank_js)
(root/"index.html").write_text(html)
print(len(html), "bytes; questions", sum(len(v) for v in bank.values()))
