"""Pull the Hadera extract from Overture Maps (which republishes OpenStreetMap with OSM ids).
usage: python fetch.py <outdir>     needs: pyarrow s3fs"""
import sys, os, pyarrow.dataset as ds, pyarrow.compute as pc, pyarrow.parquet as pq, fsspec
from concurrent.futures import ThreadPoolExecutor
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
fs = fsspec.filesystem('s3', anon=True, client_kwargs={'region_name': 'us-west-2'})
R = "overturemaps-us-west-2/release/2026-12-16.0"
F = lambda n: pc.field('bbox', n)
flt = (F('xmin') > 34.86) & (F('xmax') < 34.97) & (F('ymin') > 32.39) & (F('ymax') < 32.49)
def go(a):
    th, ty = a
    t = ds.dataset(f"{R}/theme={th}/type={ty}/", filesystem=fs, format='parquet').to_table(filter=flt)
    pq.write_table(t, f'{out}/{ty}.parquet'); print(ty, t.num_rows)
with ThreadPoolExecutor(4) as p:
    list(p.map(go, [("buildings", "building"), ("transportation", "segment"), ("base", "land_use"), ("base", "water"), ("base", "infrastructure")]))
