// Read only capability names. No network, storage reads or writes.
(function () {
  var lines = ["NEXTIN-CHECK-2"];
  function test(name, fn) {
    try { lines.push(name + "=" + (fn() ? "yes" : "no")); }
    catch (e) { lines.push(name + "=unknown"); }
  }
  test("request", function(){return typeof $request === "object" && typeof $request.url === "string";});
  test("global", function(){return typeof globalThis !== "undefined";});
  test("globalRequest", function(){return typeof globalThis !== "undefined" && !!globalThis.$request;});
  test("store", function(){return typeof $persistentStore !== "undefined" && typeof $persistentStore.read === "function" && typeof $persistentStore.write === "function";});
  test("prefs", function(){return typeof $prefs !== "undefined" && typeof $prefs.valueForKey === "function" && typeof $prefs.setValueForKey === "function";});
  test("http", function(){return typeof $httpClient !== "undefined" && typeof $httpClient.post === "function";});
  test("task", function(){return typeof $task !== "undefined" && typeof $task.fetch === "function";});
  test("replaceAll", function(){return typeof String.prototype.replaceAll === "function";});
  test("promise", function(){return typeof Promise === "function";});
  $done({status:"HTTP/1.1 200 OK", headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store"},body:lines.join("\n")});
}());
