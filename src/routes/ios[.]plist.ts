import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ios.plist")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const ipa = new URL("/taoguba.ipa", request.url).href;
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>items</key>
  <array>
    <dict>
      <key>assets</key>
      <array>
        <dict>
          <key>kind</key>
          <string>software-package</string>
          <key>url</key>
          <string>${ipa}</string>
        </dict>
      </array>
      <key>metadata</key>
      <dict>
        <key>bundle-identifier</key>
        <string>com.huiyunweilai.ticaiying</string>
        <key>bundle-version</key>
        <string>1.1.4</string>
        <key>kind</key>
        <string>software</string>
        <key>title</key>
        <string>淘股吧</string>
      </dict>
    </dict>
  </array>
</dict>
</plist>
`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
});
