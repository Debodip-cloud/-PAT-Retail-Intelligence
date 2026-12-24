"""Build data.js from the exact 22-column SQL export. No personal names or original order/customer IDs."""
import csv,json,sys
from pathlib import Path
from decimal import Decimal
source=Path(sys.argv[1])
out=Path(__file__).with_name("data.js")
dicts=[{} for _ in range(8)]
def code(i,s):
 d=dicts[i]
 if s not in d:d[s]=len(d)
 return d[s]
orders={};customers={}
def anon(d,key):
 if key not in d:d[key]=len(d)
 return d[key]
result=[]
with source.open(encoding="utf-8-sig",newline="") as f:
 for r in csv.reader(f):
  if len(r)!=22:raise ValueError(f"Expected 22 columns; got {len(r)}")
  if r[0]=="SalesOrderID":continue
  # 0 order,1 customer,2 day,3 product,4 category,5 subcategory,6 segment,7 territory,8 country,9 group,10 channel,11 qty,12 gross,13 discounts,14 net,15 cost,16 profit,17 quality
  vals=[anon(orders,r[0]),anon(customers,r[2]),int(r[4].replace("-","")),
        *[code(i,r[j]) for i,j in enumerate([7,8,9,10,11,12,13,14])],
        int(r[15]),*[float(Decimal(r[i])) if r[i] not in ("NULL","") else None for i in range(16,21)],r[21]]
  result.append(vals)
assert len(result)==121317
data={"dictionaries":[list(d) for d in dicts],"rows":result}
out.write_text("window.PAT_DATA="+json.dumps(data,separators=(",",":"),ensure_ascii=False)+";\n",encoding="utf-8")
print(out, out.stat().st_size)
