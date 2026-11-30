let map = new Map<string, Set<string>>();

map.set("123", new Set());

console.log('Map :: ', map.get("123"));

map.get("123")!.add("1232323")
map.get("123")!.add("3432frgf")
map.get("123")!.add("daf44554g")

console.log('Map :: ', map);
