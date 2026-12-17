// Diagnostic only. No request access, storage or outbound calls.
var headers = {"Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store"};
$done({status: "HTTP/1.1 200 OK", headers: headers, body: "INFO R="+typeof $request+" S="+typeof $persistentStore+" H="+typeof $httpClient+" P="+typeof $prefs+" T="+typeof $task+" G="+typeof globalThis});
