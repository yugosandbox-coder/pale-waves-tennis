/* オンライン対戦の中継サーバー（Cloudflare Worker）の場所。
   自分で Worker を作り直したときは、ここを「wss://<Worker の名前>.<アカウントのサブドメイン>.workers.dev」に書き換える。
   最後に / は付けない。詳しくは PUBLISH.md */
window.PW_ROOM_SERVER = "wss://pale-waves-rooms.yamayu-sawayama.workers.dev";
