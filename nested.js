// Diagnostic only. No request access, storage or outbound calls.
var headers = {"Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store"};
$done({response: {status: 200, headers: headers, body: "YEP-OK-NESTED"}});
