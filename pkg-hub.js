/* 교과서 대문 「교과서 자료 전체 모아보기」 — build-tbhub.py 가 DATA · CSS 를 채웁니다.
   window.SLTbHub(box) 로 그립니다. 못 그리면 false 를 돌려주고, 그때 hub.html 은 예전 표를 그립니다. */
(function () {
  var DATA = {"books":[{"g":"모의고사 올인원","m":1,"t":"2026년 10월 모의고사 올인원","u":"/mockexam-2026","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/667efaf4063ff.jpg?w=800","it":[[1797,"1","","P",31200,44700,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/667efaf4063ff.jpg?w=800",[]],[1800,"1","","H",62500,62500,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/417087958ed17.jpg?w=800",[]],[1798,"2","","P",31200,44700,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/1d0fe04f50c45.jpg?w=800",[]],[1801,"2","","H",62500,62500,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/cad846325827c.jpg?w=800",[]],[1799,"3","","P",31200,44700,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/cd7e3454379ab.jpg?w=800",[]],[1805,"3","","H",62500,62500,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/d35b7d794ecdc.jpg?w=800",[]]],"ul":{"1":"고1","2":"고2","3":"고3"}},{"g":"모의고사 올인원","m":1,"t":"2026년 9월 모의고사 올인원","u":"/mockexam-2026","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/bf27c16cd7766.png?w=800","it":[[1533,"1","","P",30500,43600,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/bf27c16cd7766.png?w=800",[]],[1541,"1","","H",61000,61000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/90b4303a2f928.jpg?w=800",[]],[1534,"2","","P",30500,43600,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/914ca35c03ddf.png?w=800",[]],[1547,"2","","H",61000,61000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/75b3d1d553681.jpg?w=800",[]],[1535,"3","","P",30500,43600,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/74573c4bcb6b3.png?w=800",[]],[1555,"3","","H",61000,61000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/e1541db0d6f04.jpg?w=800",[]]],"ul":{"1":"고1","2":"고2","3":"고3"}},{"g":"모의고사 올인원","m":1,"t":"2026년 6월 모의고사 올인원","u":"/mockexam-2026","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/b04532b1599c0.png?w=800","it":[[1073,"1","","P",30500,43600,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/b04532b1599c0.png?w=800",[]],[1074,"2","","P",30500,43600,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/ecb096925c4de.png?w=800",[]],[1075,"3","","P",30500,43600,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/027192281be2e.png?w=800",[]]],"ul":{"1":"고1","2":"고2","3":"고3"}},{"g":"모의고사 올인원","m":1,"t":"2026년 5월 모의고사 올인원","u":"/mockexam-2026","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/9c3fcc4402894.png?w=800","it":[[1076,"3","","P",30500,43600,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/9c3fcc4402894.png?w=800",[]]],"ul":{"1":"고1","2":"고2","3":"고3"}},{"g":"모의고사 올인원","m":1,"t":"2026년 3월 모의고사 올인원","u":"/mockexam-2026","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/30178742d2bb1.jpg?w=800","it":[[873,"1","","P",30500,43600,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/30178742d2bb1.jpg?w=800",[]],[874,"2","","P",30500,43600,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/fadcdb3a1dee4.jpg?w=800",[]],[882,"3","","P",30500,43600,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/8072271526bce.jpg?w=800",[]]],"ul":{"1":"고1","2":"고2","3":"고3"}},{"g":"2027 수능특강","m":1,"t":"2027 수능특강 영어","u":"/ebs-series-2027","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/061e9d5dbea0f.jpg?w=800","it":[[796,"1","","P",99500,199000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/2a07b19b0c92e.png?w=800",[]],[798,"2","","P",79272,146800,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/14234d6266e66.png?w=800",[]],[797,"3","","P",72765,132300,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/89163d4e98519.png?w=800",[]],[861,"4","","P",91260,152100,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/1f15eda5cc982.png?w=800",[]],[1567,"5","","P",123340,176200,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/061e9d5dbea0f.jpg?w=800",[]]],"ul":{"1":"지문분석","2":"변형문제 유형편","3":"핵심요약노트","4":"워크북","5":"직전보강 + 삽화 + 통합문제"}},{"g":"2027 수능특강","m":1,"t":"2027 수능특강 영어독해연습","u":"/ebs-series-2027","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/3b4bafb2651b1.jpg?w=800","it":[[901,"1","","P",93600,133800,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/0fc3675bf122f.png?w=800",[]],[802,"2","","P",86700,144500,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/16ad6ca022001.png?w=800",[]],[803,"3","","P",69345,100500,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/9c5d7bbd756ba.png?w=800",[]],[1568,"4","","P",87150,124500,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/3b4bafb2651b1.jpg?w=800",[]]],"ul":{"1":"지문분석","2":"변형문제 유형편","3":"핵심요약노트","4":"직전보강 + 삽화 + 통합문제"}},{"g":"수능특강 라이트","m":1,"t":"수능특강 라이트 영어독해연습","u":"/suneong-reading-light-2026-pdf","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/84e46282198b6.jpg?w=800","it":[[845,"1","","P",82950,118500,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/715072be433ff.png?w=800",[]],[447,"2","","P",69000,100700,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/2387573dbaef5.png?w=800",[]],[576,"2","","H",170000,340000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/5fcb4a9dc63b5.jpg?w=800",[]],[446,"3","","P",59000,90000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/90c7bfa12c3ab.png?w=800",[]],[575,"3","","H",89000,178000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/4cdf8f397c57f.jpg?w=800",[]],[1559,"4","","P",62000,88500,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/84e46282198b6.jpg?w=800",[]]],"ul":{"1":"지문분석","2":"변형문제 유형편","3":"핵심요약노트 + 문맥어휘","4":"직전보강 + 삽화 + 통합문제"}},{"g":"수능특강 라이트","m":1,"t":"수능특강 라이트 영어","u":"/suneong-light-2026-pdf","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/91bdc8f06d315.jpg?w=800","it":[[841,"1","","P",88130,125900,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/515474aaab48a.png?w=800",[]],[445,"2","","P",79000,122300,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/73b730dfae892.png?w=800",[]],[574,"2","","H",148680,239000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/923f241945476.jpg?w=800",[]],[444,"3","","P",66780,95400,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/777b59aa1ac91.png?w=800",[]],[573,"3","","H",98000,196000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/c98b616ffebc6.jpg?w=800",[]],[1558,"4","","P",61530,87900,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/91bdc8f06d315.jpg?w=800",[]]],"ul":{"1":"지문분석","2":"변형문제 유형편","3":"핵심요약노트 + 문맥어휘","4":"직전보강 + 삽화 + 통합문제"}},{"g":"올림포스","m":1,"t":"올림포스 영어독해 기본 1","u":"/olympos-basic1","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/c8b8bae83d36b.jpg?w=800","it":[[1353,"1","","P",35700,51000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/45889c336dbd9.jpg?w=800",[]],[1354,"2","","P",54950,78500,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/9bad429d4635a.jpg?w=800",[]],[1355,"3","","P",53200,76000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/a62d523724c79.jpg?w=800",[]],[1356,"4","","P",65000,93500,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/c8b8bae83d36b.jpg?w=800",[]]],"ul":{"1":"핵심요약노트","2":"변형문제 유형편","3":"워크북","4":"직전보강"}},{"g":"올림포스","m":1,"t":"올림포스 영어독해 기본 2","u":"/olympos-basic2","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/cf3e1f6b6fb31.jpg?w=800","it":[[1560,"1","","P",46410,66300,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/cf3e1f6b6fb31.jpg?w=800",[]]],"ul":{"1":"직전보강"}},{"g":"올림포스","m":1,"t":"2026 올림포스 전국연합기출 (고1)","u":"/olympos-exam1","cv":"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/763c826228517.jpg?w=800","it":[[1516,"1","","P",125300,179000,"https://cdn-optimized.imweb.me/upload/S20250610d27ad53bdae63/763c826228517.jpg?w=800",[]]],"ul":{"1":"변형문제 (1~19강)"}}]};
  var CSS = "@font-face{font-family:'MhHand';src:url(https://cdn.jsdelivr.net/gh/projectnoonnu/2411-3@1.0/Ownglyph_ParkDaHyun.woff2) format('woff2');font-display:swap}@font-face{font-family:'MhPaper';font-weight:700;src:url(https://cdn.jsdelivr.net/gh/projectnoonnu/2408-3@1.0/Paperlogy-7Bold.woff2) format('woff2');font-display:swap}@font-face{font-family:'MhPaper';font-weight:800;src:url(https://cdn.jsdelivr.net/gh/projectnoonnu/2408-3@1.0/Paperlogy-8ExtraBold.woff2) format('woff2');font-display:swap}#mh,#mh input,#mh button{font-family:'Noto Sans KR',sans-serif}#mh{color:#1F2A44;line-height:1.5;-webkit-text-size-adjust:100%}#mh *{box-sizing:border-box}#mh a{color:inherit;text-decoration:none}#mh button{font-family:inherit}#mh .hand,#mh .hand *{font-family:'MhHand','Noto Sans KR',sans-serif !important;font-weight:400 !important}#mh .pp,#mh .pp *{font-family:'MhPaper','Noto Sans KR',sans-serif !important;font-weight:800 !important}#mh .top{background:linear-gradient(180deg,#FFE9F0 0%,#FFF8FA 70%,#fff 100%);padding:48px 24px 32px;text-align:center}#mh .eye{font-size:30px;color:#E4587E;line-height:1}#mh h1{margin:8px 0 24px;font-size:40px;line-height:1.15;color:#1F2A44}#mh .sch{display:flex;align-items:center;gap:12px;max-width:760px;margin:0 auto;padding:0 10px 0 24px;background:#fff;border:2.5px solid #E4587E;border-radius:999px;box-shadow:0 10px 28px rgba(228,88,126,.18)}#mh .sch input{flex:1;min-width:0;height:60px;border:0;background:transparent;font:500 18px 'Noto Sans KR',sans-serif;color:#1F2A44;outline:0}#mh .sch .go{flex:0 0 auto;padding:10px 22px;border:0;border-radius:999px;background:#E4587E;color:#fff;font-weight:700;font-size:15px;cursor:pointer}#mh .sch-note{margin-top:10px;font-size:13px;color:#8D93A8}#mh .wrap{max-width:1240px;margin:0 auto;padding:0 24px}#mh .line{background:#fff;border:1px solid #F3D9E2;border-radius:16px;box-shadow:0 8px 24px rgba(228,88,126,.10);padding:18px 20px 20px;margin-top:8px}#mh .line-hd{display:flex;align-items:baseline;gap:10px;margin-bottom:12px;flex-wrap:wrap}#mh .line-hd .hand{font-size:26px;color:#E4587E}#mh .line-hd .pp{font-size:18px}#mh .steps{display:flex;flex-wrap:wrap;gap:14px}#mh .stp{min-width:0}#mh .stp-t{text-align:center;font-size:14px;color:#C23B65;padding-bottom:6px;border-bottom:3px solid #F6C9D7;margin-bottom:10px}#mh .stp-b{display:flex;gap:10px}#mh .cal{flex:1 1 0;min-width:0;text-align:left;padding:12px 12px 10px;border:1.5px solid #F1E3E8;border-radius:12px;background:#FFFAFC;cursor:pointer;color:#1F2A44;position:relative}#mh .cal:hover{border-color:#E4587E}#mh .cal.on{border-color:#E4587E;background:#FFEAF1;box-shadow:0 0 0 2px #E4587E inset}#mh .cal .h{display:flex;align-items:center;gap:6px}#mh .cal .no{flex:0 0 26px;width:26px;height:26px;border-radius:50%;color:#fff;font-size:12px;line-height:26px;text-align:center}#mh .cal .cn{font-size:15px}#mh .cal .d{display:block;font-size:12.5px;color:#5B6380;margin-top:5px;line-height:1.4}#mh .cal .bd{position:absolute;top:-10px;right:8px;padding:2px 10px;border-radius:999px;background:#FFE58A;font-size:12px;font-weight:700;color:#1F2A44}#mh .body{display:flex;flex-wrap:wrap;gap:28px;align-items:flex-start;padding:32px 0 80px}#mh nav{flex:1 1 230px;max-width:250px;border:1px solid #ECEEF3;padding:12px 10px;}#mh .sb{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:40px;padding:8px 12px;border:0;background:transparent;font-size:15px;font-weight:500;color:#1F2A44;cursor:pointer;text-align:left}#mh .sb:hover,#mh .ck:hover{background:#FDF0F4}#mh .sb.on{background:#FCE4EC;color:#C23B65;font-weight:700}#mh .sb.all{font-weight:900}#mh .sb em,#mh .ck em{font-style:normal;font-size:12.5px;color:#8D93A8;margin-left:auto}#mh .nv-y{font-size:13px;color:#8D93A8;padding:12px 12px 4px}#mh .nv-f{border-top:1px solid #ECEEF3;margin:12px 4px 0;padding-top:4px}#mh .nv-ft{font-size:13px;font-weight:700;color:#E4587E;padding:8px 8px 2px}#mh .ck{display:flex;align-items:center;gap:10px;width:100%;min-height:34px;padding:3px 12px;border:0;background:transparent;font-size:14px;color:#1F2A44;cursor:pointer;text-align:left}#mh .ck i{flex:0 0 16px;height:16px;border:1.5px solid #B8BDCC;border-radius:4px;background:#fff}#mh .ck.on i{background:#E4587E;border-color:#E4587E;box-shadow:inset 0 0 0 3px #fff}#mh .ck.on{font-weight:700}#mh .ck.off{opacity:.38}#mh main{flex:999 1 640px;min-width:0}#mh .bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:32px}#mh .fx{display:inline-flex;align-items:center;min-height:30px;padding:0 12px;border:0;border-radius:999px;background:#FCE4EC;color:#C23B65;font-size:13px;font-weight:700;cursor:pointer}#mh .cnt{margin-left:auto;font-size:13px;color:#8D93A8}#mh .empty{padding:56px 0;text-align:center;color:#5B6380}#mh section.rd{margin-top:36px}#mh .rd-h{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding-bottom:10px;border-bottom:2.5px solid #1F2A44}#mh .rd-h h2{margin:0;font-size:24px;line-height:1.3;color:#1F2A44}#mh .rd-h h2 a:hover{color:#C23B65}#mh .rd-cv{flex:0 0 48px;width:48px;height:48px;object-fit:cover;box-shadow:0 2px 6px rgba(31,42,68,.18);background:#F3F4F8}#mh .rd-n{font-size:14px;color:#E4587E;font-weight:700}#mh .rd-tg{margin-left:auto;min-height:36px;padding:0 16px;border:1.5px solid #F4A3BD;border-radius:999px;background:#fff;color:#C23B65;font-size:13.5px;font-weight:700;cursor:pointer}#mh .rd-tg:hover{background:#FFEAF1}#mh .st{display:flex;border-bottom:1px solid #F0E6EA}#mh .st-l{flex:0 0 140px;padding:16px 14px}#mh .st-no{font-size:13px;letter-spacing:.5px}#mh .st-nm{font-size:24px;line-height:1.1;margin-top:2px;white-space:nowrap}#mh .st-tip{font-size:12px;color:#6B7290;margin-top:4px;white-space:nowrap}#mh .st-r{flex:1 1 0;min-width:0;padding:6px 12px 6px 0}#mh .ln{display:flex;gap:12px;align-items:center;padding:8px 0}#mh .cv{flex:0 0 64px;width:64px;height:64px;object-fit:cover;background:#F3F4F8;box-shadow:0 2px 6px rgba(31,42,68,.18)}#mh .ln-m{flex:1 1 0;min-width:0;white-space:nowrap}#mh .pill{display:inline-flex;align-items:center;gap:5px;padding:3px 12px 2px;border-radius:999px;font-size:20px;line-height:1.2;white-space:nowrap;vertical-align:middle}#mh .pill b{width:7px;height:7px;border-radius:50%;background:currentColor}#mh .bdg{display:inline-block;margin-left:6px;padding:1px 9px;border-radius:999px;background:#FFE58A;font-size:11.5px;font-weight:700;color:#1F2A44;vertical-align:middle}#mh .pv{display:inline-flex;align-items:center;gap:4px;margin-left:6px;padding:2px 10px;border:1px solid #F4A3BD;border-radius:999px;background:#fff;font-size:11.5px;font-weight:700;color:#C23B65;cursor:pointer;vertical-align:middle}#mh .pv:hover{background:#FFEAF1}#mh .nm{display:block;font-size:14.5px;font-weight:500;margin-top:4px;line-height:1.35;overflow:hidden;text-overflow:ellipsis}#mh .nm:hover{color:#C23B65}#mh .cmp{display:flex;align-items:center;gap:4px;margin-top:6px;flex-wrap:wrap}#mh .cmp>b{font-size:12px;color:#C23B65;margin-right:2px}#mh .cmp span{padding:1px 8px;border-radius:999px;font-size:12px;font-weight:700}#mh .buys{flex:0 0 auto;display:flex;gap:8px}#mh .buy{width:178px;display:flex;align-items:center;gap:8px;min-height:56px;padding:8px 12px;white-space:nowrap;border:1px solid #ECE3E7;background:#fff;color:#1F2A44}#mh .buy:hover{border-color:#E4587E;background:#FFF7FA}#mh .buy.none{border-style:dashed;color:#C4C8D4;justify-content:center;background:transparent;font-size:14px}#mh .fm{padding:2px 8px;font-size:12px;font-weight:700;background:#EEF0F5;color:#3A4363}#mh .fm.hw{background:#E5F3EA;color:#2F7A55}#mh .pr{margin-left:auto;text-align:right;line-height:1.25}#mh .pr s{display:block;font-size:12px;color:#A0A5B8}#mh .pr i{font-style:normal;font-size:13px;font-weight:900;color:#E4587E}#mh .pr b{font-size:16px}#mh .free{margin-top:12px;padding:12px 16px;background:#FFEAF1;border-radius:16px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}#mh .free .hand{font-size:22px;color:#C23B65;margin-right:6px}#mh .free a{padding:6px 12px;background:#fff;border-radius:999px;font-size:13.5px;font-weight:500}#mh .free a b{color:#2F7A55}#mh .free a:hover{color:#C23B65}#mh .fold{padding:14px 4px;color:#6B7290;font-size:14px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}#mh .fold span{padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700}#mh-pop{position:fixed;inset:0;background:rgba(31,42,68,.55);display:flex;align-items:center;justify-content:center;padding:24px;z-index:99999;font-family:'Noto Sans KR',sans-serif;color:#1F2A44}#mh-pop *{box-sizing:border-box}#mh-pop .bx{width:100%;max-width:1000px;max-height:calc(100vh - 32px);overflow:auto;background:#fff;border-radius:20px;padding:22px 24px 24px}#mh-pop .hd{display:flex;align-items:center;gap:10px;margin-bottom:14px}#mh-pop .hd .hand{font-family:'MhHand','Noto Sans KR',sans-serif !important;font-weight:400 !important;font-size:24px;color:#E4587E;flex:0 0 auto}#mh-pop .hd b{font-family:'MhPaper','Noto Sans KR',sans-serif !important;font-weight:800 !important;font-size:19px;min-width:0}#mh-pop .x{margin-left:auto;flex:0 0 44px;width:44px;height:44px;border:0;border-radius:50%;background:#F3F4F8;font-size:20px;cursor:pointer;color:#1F2A44}#mh-pop .stage{position:relative;padding:0 56px}#mh-pop .pvrow{display:grid !important;margin:0 !important;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}#mh-pop figure{margin:0;min-width:0}#mh-pop .pvrow::before,#mh-pop .pvrow::after{display:none !important}#mh-pop .tg{margin-bottom:6px;height:28px}#mh-pop .tg span{padding:2px 12px;border-radius:999px;font-family:'MhHand','Noto Sans KR',sans-serif !important;font-weight:400 !important;font-size:20px;line-height:1.2}#mh-pop img{display:block;width:100%;aspect-ratio:1/1.414;object-fit:cover;object-position:top;border:1px solid #ECEEF3;box-shadow:0 4px 14px rgba(31,42,68,.10);background:#F7F8FA}#mh-pop .arr{position:absolute;top:50%;margin-top:-6px;width:46px;height:46px;border:0;border-radius:50%;background:#E4587E;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 12px rgba(228,88,126,.35)}#mh-pop .arr.dis{background:#F1D3DD;box-shadow:none;cursor:default}#mh-pop .dots{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:14px;flex-wrap:wrap}#mh-pop .dots i{height:8px;width:8px;border-radius:999px;background:#F1D3DD}#mh-pop .dots i.on{width:22px;background:#E4587E}#mh-pop .dots em{font-style:normal;margin-left:10px;font-size:13px;font-weight:700;color:#5B6380}#mh-pop .pk{margin-top:12px;padding:10px 14px;background:#FFF4F7;border-radius:12px;font-size:14px;color:#4B5370}#mh-pop .ft{display:flex;justify-content:flex-end;margin-top:14px}#mh-pop .ft a{display:inline-flex;align-items:center;min-height:46px;padding:0 22px;border-radius:999px;background:#E4587E;color:#fff;font-weight:700;text-decoration:none}@media (max-width:1000px){#mh nav{position:static;max-width:none;flex:1 1 100%;max-height:none;display:flex;flex-wrap:wrap;gap:4px;padding:10px}#mh nav .sb{width:auto;min-height:36px;border:1px solid #ECEEF3;border-radius:999px;padding:4px 14px;font-size:14px}#mh nav .sb em{margin-left:6px}#mh .nv-y{display:none}#mh .nv-f{flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:2px;margin:6px 0 0}#mh .nv-ft{flex:0 0 100%;padding:4px 4px 0}#mh .ck{width:auto;padding:3px 10px}}@media (max-width:760px){#mh .top{padding:32px 16px 22px}#mh .eye{font-size:24px}#mh h1{font-size:27px;margin-bottom:16px}#mh .sch{padding:0 6px 0 16px}#mh .sch input{height:50px;font-size:16px}#mh .sch .go{padding:8px 16px;font-size:14px}#mh .wrap{padding:0 14px}#mh .line{padding:14px 12px}#mh .steps{gap:10px}#mh .stp{flex:1 1 100% !important}#mh .stp-b{padding-top:6px}#mh .cal{padding:10px}#mh .cal .d{font-size:12px}#mh .body{padding-top:20px;gap:16px}#mh .rd-h h2{font-size:20px}#mh .rd-cv{flex-basis:40px;width:40px;height:40px}#mh .st{flex-direction:column}#mh .st-l{flex:none;padding:12px 4px 2px;display:flex;align-items:baseline;gap:8px}#mh .st-nm{font-size:22px;margin:0}#mh .st-tip{margin:0}#mh .st-r{padding:0 0 6px}#mh .ln{flex-wrap:wrap;gap:10px}#mh .cv{flex-basis:52px;width:52px;height:52px}#mh .ln-m{flex:1 1 0;white-space:normal}#mh .pill{font-size:18px}#mh .buys{flex:1 1 100%}#mh .buy{flex:1 1 0;width:auto;min-height:50px;padding:6px 10px}#mh-pop{padding:10px}#mh-pop .bx{padding:16px 14px 18px}#mh-pop .stage{padding:0 40px}#mh-pop .pvrow{grid-template-columns:minmax(0,1fr)}#mh-pop .arr{width:38px;height:38px}}#mh .sbs{display:block;margin:2px 0 6px 8px}#mh .sbk{display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:4px 8px;border:0;border-radius:8px;background:none;font-size:13.5px;color:#3A4363;text-align:left;cursor:pointer}#mh .sbk:hover{background:#FFF4F7}#mh .sbk.on{background:#FCE4EC;color:#C23B65;font-weight:700}#mh .sbk em{margin-left:auto;font-style:normal;font-size:12px;color:#A0A5B8}#mh .sbc{flex:0 0 26px;width:26px;height:34px;object-fit:cover;box-shadow:0 1px 4px rgba(31,42,68,.2);background:#EEF0F4}#mh .nocv{display:inline-block;background:#EEF0F4;box-shadow:none}#mh .grp{margin-top:34px}#mh .grp:first-of-type{margin-top:12px}#mh .grp-h{display:flex;align-items:baseline;gap:10px;padding-bottom:10px;border-bottom:2.5px solid #1F2A44}#mh .grp-h h2{margin:0;font-size:22px;color:#1F2A44}#mh .grp-h span{font-size:14px;color:#E4587E;font-weight:700}#mh .bk{display:flex;gap:14px;align-items:center;padding:12px 14px;border-bottom:1px solid #F0E6EA;cursor:pointer}#mh .bk:hover{background:#FFFAFC}#mh .bk .nc{flex:0 0 44px;width:44px;height:58px;object-fit:cover;box-shadow:0 2px 6px rgba(31,42,68,.18);background:#EEF0F4}#mh .bk .bi{flex:1;min-width:0}#mh .bk .bi b{font-size:16px;color:#1F2A44}#mh .bk .bi .cnt2{margin-left:8px;font-size:13px;color:#8D93A8}#mh .kp{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}#mh .kp span{padding:1px 8px;border-radius:999px;font-size:11.5px;font-weight:700}#mh .bk .tgb{flex:0 0 auto;padding:7px 14px;border:0;border-radius:999px;background:#F3F4F8;font-weight:700;font-size:13px;color:#3A4363;cursor:pointer}#mh .bk.open{background:#FFF4F8;border-bottom:0}#mh .bcard{display:flex;gap:20px;align-items:center;padding:20px;margin-top:6px;border:1px solid #F1DDE5;border-radius:16px;background:linear-gradient(135deg,#FFF4F8,#fff)}#mh .bcard .bc{flex:0 0 96px;width:96px;height:128px;object-fit:cover;box-shadow:4px 6px 14px rgba(31,42,68,.18);background:#EEF0F4}#mh .bcard .bp{font-size:13px;color:#8D93A8}#mh .bcard .bt{font-family:'MhPaper','Noto Sans KR',sans-serif;font-weight:800;font-size:26px;color:#1F2A44;line-height:1.3}#mh .bcard .bs{margin-top:4px;font-size:14px;color:#5B6380}#mh .bcard .bb{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}#mh .btn1{display:inline-flex;align-items:center;padding:9px 18px;border-radius:999px;background:#E4587E;color:#fff !important;font-weight:700;font-size:14px;text-decoration:none}#mh .tbl{margin:14px 0 26px;border-top:2.5px solid #1F2A44}#mh .tr{display:grid;grid-template-columns:150px repeat(var(--n),minmax(0,1fr));align-items:stretch;border-bottom:1px solid #F0E6EA}#mh .tr>div{padding:9px 5px;text-align:center;min-width:0}#mh .tr.th0{border-bottom:0}#mh .tr.th0 .sth{font-family:'MhPaper','Noto Sans KR',sans-serif;font-weight:700;font-size:13px;color:#C23B65;border-bottom:3px solid #F8C9D7;margin:0 4px}#mh .tr.th{background:#FFFAFC}#mh .tr.alt{background:#FCFCFE}#mh .tr.pk{background:#FFF4F7}#mh .tr .bdg3{display:inline-block;margin-top:4px;padding:1px 8px;border-radius:999px;background:#FFE58A;font-size:11px;font-weight:700}#mh .uh{font-size:13px;font-weight:700;color:#5B6380;align-self:center}#mh .ul{text-align:left !important;padding-left:10px !important;align-self:center;display:flex;align-items:center;gap:9px;font-weight:800;font-size:15px;color:#1F2A44}#mh .ul small{display:block;font-weight:500;font-size:12px;color:#6B7290;line-height:1.35}#mh .uc{flex:0 0 44px;width:44px;height:44px;object-fit:cover;box-shadow:0 2px 6px rgba(31,42,68,.18);background:#F3F4F8}#mh .cell{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}#mh .cell .kl{display:none}#mh .sol{display:inline-block;padding:4px 10px;border-radius:999px;background:#fff;color:#E4587E !important;border:1.5px solid #E4587E;font-size:12px;font-weight:700;white-space:nowrap;text-decoration:none}#mh .sol:hover{background:#E4587E;color:#fff !important}#mh .sol.h{border-color:#2F7A55;color:#2F7A55 !important}#mh .sol.h:hover{background:#2F7A55;color:#fff !important}#mh .cnn{font-size:12px;color:#5B6380}#mh .cnn s{color:#A0A5B8;margin-right:3px}#mh .none{color:#D3D6DF}#mh .tnote{margin:-14px 0 22px;font-size:12.5px;color:#8D93A8}@media (max-width:760px){#mh .tr.th0,#mh .tr.th{display:none}#mh .tr{display:flex;flex-wrap:wrap;gap:6px;padding:10px 4px}#mh .tr>div{padding:0;text-align:left}#mh .ul{flex:0 0 100%;padding-left:0 !important}#mh .cell{flex-direction:row;flex-wrap:wrap;gap:4px;padding:4px 6px !important;border:1px solid #F0E6EA;border-radius:10px;background:#fff}#mh .cell .kl{display:inline;font-size:12px;font-weight:700}#mh .cell.empty{display:none}#mh .bcard{flex-direction:row;align-items:flex-start;padding:14px;gap:14px}#mh .bcard .bc{flex-basis:70px;width:70px;height:94px}#mh .bcard .bt{font-size:20px}#mh .bk .tgb{padding:6px 10px}}#mh .tbl.mid .tr{grid-template-columns:260px repeat(2,minmax(0,1fr))}@media (max-width:760px){#mh .tbl.mid .tr{display:flex}}#mh .prl{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;line-height:1.25;white-space:nowrap;font-size:12px;text-decoration:none;color:#1F2A44}#mh .prl .fm{padding:1px 5px;background:#EEF0F5;color:#3A4363;font-size:10.5px;font-weight:700}#mh .prl .fm.hw{background:#E5F3EA;color:#2F7A55}#mh .prl s{color:#A0A5B8;font-size:11px}#mh .prl i{font-style:normal;color:#E4587E;font-weight:700}#mh .prl b{font-size:15px}#mh .prl .r1{display:flex;align-items:baseline;gap:4px}#mh .prl:hover b{color:#C23B65}#mh .cell .cb{display:flex;align-items:center;gap:6px}@media (max-width:760px){#mh .prl{align-items:flex-start}}#mh.sub .sub-h{max-width:1200px;margin:28px auto 0;padding:0 24px;font-size:24px;font-weight:800;color:#1f2340;letter-spacing:-.02em}#mh.sub .wrap{padding-top:20px}@media (max-width:760px){#mh.sub .sub-h{font-size:19px;margin-top:18px;padding:0 16px}}#mh .tr.pk .ul{gap:7px}#mh .tr.pk .ul span{white-space:nowrap;letter-spacing:-.07em;font-size:14px}";
  var SUPP = DATA.mode === 'supp';
  var BASE = window.SL_TB_BASE || 'https://daechisecret.github.io/imweb-assets/';
  var BK = (DATA.books || []).filter(function (b) { return b.it && b.it.length; });
  var KINDS = ['핵심요약', '지문분석', '워크북', '유형편', '심화편', '직전보강'];
  var KNAME = { '핵심요약': '핵심요약노트', '유형편': '변형문제 유형편', '심화편': '변형문제 심화편' };
  var SHORT = { '유형편': '유형편', '심화편': '심화편', '핵심요약': '핵심요약' };
  var STEPS = [['STEP 1 · 이해', ['핵심요약', '지문분석']], ['STEP 2 · 반복', ['워크북']], ['STEP 3 · 실전', ['유형편', '심화편']], ['STEP 4 · 마무리', ['직전보강']]];
  var PC = { '핵심요약': ['#FFE6D3', '#B0592A'], '지문분석': ['#ECE3FF', '#6A4FC0'], '워크북': ['#FFF2C4', '#86680A'], '유형편': ['#DFE7FF', '#3555A8'], '심화편': ['#E0E3F3', '#2B3A67'], '직전보강': ['#FFE1DE', '#B4453A'], '패키지': ['#FFD9E5', '#C23B65'], 'PDF': ['#EEF0F5', '#3A4363'], '한글': ['#E5F3EA', '#2F7A55'] };
  var BADGE = { '유형편': '중하위권 추천', '심화편': '상위권 추천', '직전보강': '시험 전 추천' };
  var LINE = [['STEP 1 · 이해', [['01', '핵심요약', '핵심요약노트', '5단계 정리 노트 + 백지노트', '#E4587E']]], ['', [['02', '지문분석', '지문분석', '문장별 분석 + 단어장 · 파이널체크', '#5C5FC8']]],
    ['STEP 2 · 반복', [['03', '워크북', '워크북', '8가지 활동 반복 학습 + 정답지', '#D9772B']]],
    ['STEP 3 · 실전', [['04', '유형편', '변형문제 유형편', '12유형 변형문제 + 정답 · 해설', '#E0457B', '중하위권 추천'], ['05', '심화편', '변형문제 심화편', '어법 · 어휘 · 서술형, 틀린 것 모두 고르기', '#23315E', '상위권 추천']]],
    ['STEP 4 · 마무리', [['06', '직전보강', '직전보강', '핵심 정리 + 통합 실전문제', '#B3213F', '시험 전 추천']]]];
  var PRI = ['핵심요약', '유형편', '지문분석', '워크북', '심화편', '직전보강'];
  var ROOT = null, S = { g: '', b: -1, ks: [], q: '', open: {} };

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function won(p) { return Number(p || 0).toLocaleString('ko-KR') + '원'; }
  function sq(s) { return String(s || '').replace(/[\s()]/g, '').toLowerCase(); }
  function shop(n) { return '/shop_view/?idx=' + n; }
  function cov(b) { return SUPP ? (b.cvi || '') : b.cv ? (/^https?:/.test(b.cv) ? b.cv : BASE + b.cv) : ''; }
  function grpOf(i) { return BK[i].g; }
  function groups() { var a = []; BK.forEach(function (b) { if (a.indexOf(b.g) < 0) a.push(b.g); }); return a; }
  function gradeTxt(g) { if (SUPP) return g; var m = g.match(/^고(\d) · (.*)$/); return m ? '고등학교 ' + m[1] + '학년 · ' + m[2] : g.replace(/^중(\d)$/, '중학교 $1학년'); }
  function uord(u) { return u === 'P' ? -1 : /^SL/.test(u) ? 100 + (+(u.slice(2)) || 0) : /^M/.test(u) ? 150 + (+u.slice(1) || 0) : /^T/.test(u) ? 200 + (+u.slice(1) || 0) : +u; }
  function units(b) { var a = []; b.it.forEach(function (x) { if (a.indexOf(x[1]) < 0) a.push(x[1]); }); return a.sort(function (p, q) { return uord(p) - uord(q); }); }
  function uword(b) { if (SUPP) return '강'; var c = { '과': 0, '강': 0 }; b.it.forEach(function (x) { if (c[x[4]] !== undefined) c[x[4]]++; }); return c['강'] > c['과'] ? '강' : '과'; }
  function ulabel(b, u) { if (b.ul && b.ul[u]) return b.ul[u]; if (SUPP && u === 'P') return '전범위 패키지'; if (/^M\d/.test(u)) return 'Mini Test ' + u.slice(1); if (/^T/.test(u)) return 'TEST' + (u.length > 1 ? ' ' + u.slice(1) : ''); return u === 'P' ? '전 강 패키지' : /^SL/.test(u) ? 'SL' + (u.length > 2 ? ' ' + u.slice(2) : '') + (b.m ? '' : uword(b)) : u + (b.m ? '강' : uword(b)); }
  function kindsOf(b) { return b.m ? [] : KINDS.filter(function (k) { return b.it.some(function (x) { return x[2] === k; }); }); }
  function hasPv(x) { return x[7] && x[7].length; }

  function matchB(b) {
    if (S.ks.length && !b.m && !b.it.some(function (x) { return S.ks.indexOf(x[2]) >= 0; })) return false;
    if (S.ks.length && b.m) return false;
    if (!S.q) return true;
    var hay = sq(b.g + gradeTxt(b.g) + b.t + (b.m ? '패키지전범위' : ''));
    return qtok().words.every(function (w) { return hay.indexOf(w) >= 0 || b.it.some(function (x) { return b.m && sq(x[2]).indexOf(w) >= 0; }); });
  }
  function qtok() {
    var words = [], u = '';
    String(S.q).split(/\s+/).forEach(function (w) {
      if (!w) return; var m = w.match(/^(\d{1,2})\s*[과강]$/);
      if (m) u = m[1]; else words.push(sq(w).replace(/^공통(\d)$/, '공통영어$1').replace(/^고등(\d)$/, '고등영어$1'));
    });
    return { words: words, u: u };
  }

  /* ── 표 ── */
  function tableHigh(b) {
    var ks = kindsOf(b).filter(function (k) { return !S.ks.length || S.ks.indexOf(k) >= 0; });
    var SC = STEPS.map(function (s) { return [s[0], s[1].filter(function (k) { return ks.indexOf(k) >= 0; })]; }).filter(function (s) { return s[1].length; });
    var n = ks.length, h = '<div class="tbl" style="--n:' + n + '"><div class="tr th0"><div></div>';
    SC.forEach(function (s) { h += '<div class="sth" style="grid-column:span ' + s[1].length + '">' + s[0] + '</div>'; });
    h += '</div><div class="tr th"><div class="uh">' + uword(b) + '</div>';
    SC.forEach(function (s) { s[1].forEach(function (k) { var c = PC[k]; h += '<div><span class="pill hand" style="background:' + c[0] + ';color:' + c[1] + '"><b></b>' + esc(SHORT[k] || k) + '</span>' + (BADGE[k] ? '<div class="bdg3">' + BADGE[k] + '</div>' : '') + '</div>'; }); });
    h += '</div>';
    var qu = qtok().u;
    units(b).forEach(function (u, i) {
      if (qu && u !== qu) return;
      var row = b.it.filter(function (x) { return x[1] === u; });
      var lead = PRI.map(function (k) { return row.filter(function (x) { return x[2] === k && x[6]; })[0]; }).filter(Boolean)[0];
      h += '<div class="tr' + (u === 'P' ? ' pk' : i % 2 ? ' alt' : '') + '"><div class="ul">' + (lead ? '<img class="uc" src="' + esc(lead[6]) + '" alt="" loading="lazy">' : '') + '<span>' + esc(ulabel(b, u)) + '</span></div>';
      SC.forEach(function (s) {
        s[1].forEach(function (k) {
          var x = row.filter(function (y) { return y[2] === k; })[0];
          if (!x) { h += '<div class="cell empty"><span class="none">—</span></div>'; return; }
          if (SUPP) {
            var xs = row.filter(function (y) { return y[2] === k; }).sort(function (p, q) { return p[3] === 'P' ? -1 : 1; });
            var ld = xs.filter(hasPv)[0];
            h += '<div class="cell"><span class="kl" style="color:' + PC[k][1] + '">' + esc(SHORT[k] || k) + '</span>' + xs.map(priceTag).join('') +
              (ld || x[5] ? '<div class="cb">' + (ld ? '<button type="button" class="pv" data-a="pv" data-id="' + ld[0] + '">미리보기</button>' : '') + (x[5] ? '<span class="cnn">' + esc(x[5]) + '</span>' : '') + '</div>' : '') + '</div>';
            return;
          }
          h += '<div class="cell"><span class="kl" style="color:' + PC[k][1] + '">' + esc(SHORT[k] || k) + '</span>' + (hasPv(x) ? '<button type="button" class="pv" data-a="pv" data-id="' + x[0] + '">미리보기</button>' : '') +
            '<a class="sol" href="' + shop(x[0]) + '">쏠북에서 구매</a>' + (x[5] ? '<span class="cnn">' + esc(x[5]) + '</span>' : '') + '</div>';
        });
      });
      h += '</div>';
    });
    return h + '</div>';
  }
  function priceTag(x) {
    var off = x[9] > x[8] ? Math.round((1 - x[8] / x[9]) * 100) : 0, hw = x[3] === 'H';
    return '<a class="prl" href="' + shop(x[0]) + '"><span class="r1"><span class="fm' + (hw ? ' hw' : '') + '">' + (hw ? 'HWP' : 'PDF') + '</span>' + (off ? '<s>' + won(x[9]) + '</s><i>(' + off + '%)</i>' : '') + '</span><b>' + (x[8] ? won(x[8]) : '무료') + '</b></a>';
  }
  function tableMid(b) {
    var h = '<div class="tbl mid" style="--n:2"><div class="tr th"><div class="uh">구성</div><div><span class="pill hand" style="background:' + PC.PDF[0] + ';color:' + PC.PDF[1] + '"><b></b>PDF</span></div><div><span class="pill hand" style="background:' + PC['한글'][0] + ';color:' + PC['한글'][1] + '"><b></b>한글(HWP) 편집용</span></div></div>';
    var qu = qtok().u;
    units(b).forEach(function (u, i) {
      if (qu && u !== qu && u !== 'P') return;
      var row = b.it.filter(function (x) { return x[1] === u; }), ti = (row.filter(function (x) { return x[2]; })[0] || [])[2] || '';
      var th = (row.filter(function (x) { return x[6]; })[0] || [])[6];
      h += '<div class="tr' + (u === 'P' ? ' pk' : i % 2 ? ' alt' : '') + '"><div class="ul">' + (th ? '<img class="uc" src="' + esc(th) + '" alt="" loading="lazy">' : '') + '<span>' + esc(ulabel(b, u)) + (ti ? '<small>' + esc(ti) + '</small>' : '') + '</span></div>';
      ['P', 'H'].forEach(function (f) {
        var x = row.filter(function (y) { return y[3] === f; })[0];
        if (!x) { h += '<div class="cell empty"><span class="none">—</span></div>'; return; }
        var off = x[5] > x[4] ? Math.round((1 - x[4] / x[5]) * 100) : 0;
        h += '<div class="cell"><span class="kl">' + (f === 'H' ? '한글' : 'PDF') + '</span>' + (hasPv(x) ? '<button type="button" class="pv" data-a="pv" data-id="' + x[0] + '">미리보기</button>' : '') +
          priceTag([x[0], 0, 0, x[3], 0, 0, 0, 0, x[4], x[5]]) + '</div>';
      });
      h += '</div>';
    });
    return h + '</div>';
  }
  function card(i) {
    var b = BK[i], c = cov(b), us = units(b).filter(function (u) { return u !== 'P'; });
    var first = us[0], last = us.filter(function (u) { return !/^SL/.test(u); }).slice(-1)[0];
    return '<div class="bcard">' + (c ? '<img class="bc" src="' + c + '" alt="' + esc(b.t) + ' 표지">' : '<span class="bc nocv"></span>') + '<div style="flex:1;min-width:0"><div class="bp">' + esc(gradeTxt(b.g)) + '</div>' +
      '<div class="bt">' + esc(b.t) + '</div><div class="bs">' + (first ? ulabel(b, first) + (last && last !== first ? '~' + ulabel(b, last) : '') + ' · ' : '') + '자료 ' + b.it.length + '개 · ' + (SUPP ? '강별 자료 + 전범위 패키지 · PDF · 한글(HWP)' : b.m ? 'PDF는 바로 다운로드, 한글(HWP)은 편집용' : '구매는 쏠북에서 진행돼요') + '</div>' +
      '<div class="bb"><a class="btn1" href="' + esc(b.u) + '">이 교재 자료 전체 보기</a></div></div></div>' + (b.m ? tableMid(b) : tableHigh(b));
  }
  function bookRow(i, open) {
    var b = BK[i], c = cov(b);
    var pills = b.m ? '<span style="background:' + PC.PDF[0] + ';color:' + PC.PDF[1] + '">PDF</span>' + (b.it.some(function (x) { return x[3] === 'H'; }) ? '<span style="background:' + PC['한글'][0] + ';color:' + PC['한글'][1] + '">한글(HWP)</span>' : '')
      : kindsOf(b).map(function (k) { return '<span style="background:' + PC[k][0] + ';color:' + PC[k][1] + '">' + esc(SHORT[k] || k) + '</span>'; }).join('');
    return '<div class="bk' + (open ? ' open' : '') + '" data-a="tg" data-i="' + i + '" role="button" tabindex="0" aria-expanded="' + !!open + '">' + (c ? '<img class="nc" src="' + c + '" alt="" loading="lazy">' : '<span class="nc nocv"></span>') +
      '<div class="bi"><b>' + esc(b.t) + '</b><span class="cnt2">자료 ' + b.it.length + '개</span><div class="kp">' + pills + '</div></div><button type="button" class="tgb" tabindex="-1">' + (open ? '접기 ▴' : '펼치기 ▾') + '</button></div>' + (open ? card(i) : '');
  }

  function draw() {
    var gs = groups(), list = [];
    BK.forEach(function (b, i) { if ((!S.g || b.g === S.g) && (S.b < 0 || S.b === i) && matchB(b)) list.push(i); });
    /* 왼쪽 */
    var h = '<button type="button" class="sb all' + (!S.g && S.b < 0 ? ' on' : '') + '" data-a="all">전체 보기<em>' + BK.length + '</em></button>';
    var lastHead = '';
    gs.forEach(function (g) {
      var head = '전범위 · 올인원 패키지';
      if (head !== lastHead) { h += '<div class="nv-y">' + head + '</div>'; lastHead = head; }
      var mine = BK.map(function (b, i) { return i; }).filter(function (i) { return BK[i].g === g; });
      h += '<button type="button" class="sb' + (S.g === g && S.b < 0 ? ' on' : '') + '" data-a="g" data-v="' + esc(g) + '"><span>' + esc(g) + '</span><em>' + mine.length + '</em></button>';
      if (S.g === g) {
        h += '<div class="sbs">' + mine.map(function (i) { var b = BK[i], c = cov(b);
          return '<button type="button" class="sbk' + (S.b === i ? ' on' : '') + '" data-a="b" data-i="' + i + '">' + (c ? '<img class="sbc" src="' + c + '" alt="" loading="lazy">' : '<span class="sbc nocv"></span>') + '<span>' + esc(b.t) + '</span><em>' + b.it.length + '</em></button>'; }).join('') + '</div>';
      }
    });
    if (SUPP || !BK.every(function (b) { return b.m; })) h += '<div class="nv-f"><div class="nv-ft">' + (SUPP ? '자료 종류' : '자료 종류 (고등)') + '</div>' + KINDS.map(function (k) {
      var n = 0; BK.forEach(function (b) { if ((!S.g || b.g === S.g) && !b.m) n += b.it.filter(function (x) { return x[2] === k; }).length; });
      return '<button type="button" class="ck' + (S.ks.indexOf(k) >= 0 ? ' on' : '') + (n ? '' : ' off') + '" data-a="k" data-v="' + k + '"><i></i>' + esc(KNAME[k] || k) + '<em>' + n + '</em></button>'; }).join('') + '</div>';
    ROOT.querySelector('nav').innerHTML = h;
    /* 가운데 */
    var chips = [];
    if (S.g) chips.push(['g', S.g]);
    if (S.b >= 0) chips.push(['b', BK[S.b].t]);
    S.ks.forEach(function (k) { chips.push(['k:' + k, KNAME[k] || k]); });
    if (S.q) chips.push(['q', '「' + S.q + '」']);
    var nIt = 0; list.forEach(function (i) { nIt += BK[i].it.length; });
    var m = '<div class="bar">' + chips.map(function (c) { return '<button type="button" class="fx" data-a="drop" data-v="' + esc(c[0]) + '">' + esc(c[1]) + ' ✕</button>'; }).join('') + '<span class="cnt">교재 ' + list.length + '종 · 자료 ' + nIt + '개</span></div>';
    if (!list.length) m += '<p class="empty">조건에 맞는 교재가 없어요. 고른 조건을 하나씩 지워 보세요.</p>';
    var auto = list.length <= 2 && (S.q || S.b >= 0);
    gs.forEach(function (g) {
      var xs = list.filter(function (i) { return BK[i].g === g; }); if (!xs.length) return;
      m += '<section class="grp"><div class="grp-h"><h2 class="pp">' + esc(gradeTxt(g)) + '</h2><span>교재 ' + xs.length + '종</span></div>' +
        xs.map(function (i) { if (i === S.b) return card(i); var o = S.open[i] !== undefined ? S.open[i] : auto; return bookRow(i, o); }).join('') + '</section>';
      if (S.b >= 0) {
        var others = BK.map(function (b, i) { return i; }).filter(function (i) { return BK[i].g === g && i !== S.b; });
        if (others.length) m += '<section class="grp"><div class="grp-h"><h2 class="pp">같은 과목 다른 교재</h2><span>' + others.length + '종</span></div>' + others.map(function (i) { return bookRow(i, !!S.open[i]); }).join('') + '</section>';
      }
    });
    ROOT.querySelector('main').innerHTML = m;
    drawLine();
  }
  function drawLine() {
    var h = '';
    var steps = [['STEP 1 · 이해', [LINE[0][1][0], LINE[1][1][0]]], LINE[2], LINE[3], LINE[4]];
    steps.forEach(function (s) {
      h += '<div class="stp" style="flex:' + s[1].length + ' 1 0"><div class="stp-t pp">' + s[0] + '</div><div class="stp-b">';
      s[1].forEach(function (x) {
        h += '<button type="button" class="cal' + (S.ks.length === 1 && S.ks[0] === x[1] ? ' on' : '') + '" data-a="line" data-v="' + x[1] + '">' + (x[5] ? '<span class="bd">' + x[5] + '</span>' : '') +
          '<span class="h"><span class="no pp" style="background:' + x[4] + '">' + x[0] + '</span><span class="cn pp" style="color:' + x[4] + '">' + x[2] + '</span></span><span class="d">' + x[3] + '</span></button>';
      });
      h += '</div></div>';
    });
    var stp = ROOT.querySelector('.steps'); if (stp) stp.innerHTML = h;
  }

  /* ── 미리보기 창 (모의고사 대문과 같은 모양) ── */
  var PV = null;
  function find(id) { for (var i = 0; i < BK.length; i++) for (var j = 0; j < BK[i].it.length; j++) if (BK[i].it[j][0] === id) return [BK[i], BK[i].it[j]]; return null; }
  function openPv(id) {
    var f = find(id); if (!f || !hasPv(f[1])) return;
    var b = f[0], x = f[1], k = b.m ? (x[3] === 'H' ? '한글' : 'PDF') : x[2];
    PV = { t: b.g + ' ' + b.t + ' · ' + ulabel(b, x[1]) + ' ' + (b.m ? x[2] : (KNAME[k] || k)), k: KNAME[k] || k, c: PC[k] || PC.PDF, sl: x[7], at: 0, u: shop(x[0]) };
    var el = document.getElementById('mh-pop');
    if (!el) { el = document.createElement('div'); el.id = 'mh-pop'; document.body.appendChild(el); }
    el.style.display = 'flex'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', '샘플 미리보기');
    drawPv(); document.documentElement.style.overflow = 'hidden';
    var xb = el.querySelector('.x'); if (xb) xb.focus();
  }
  function per() { return window.innerWidth <= 760 ? 1 : 3; }
  function drawPv() {
    var el = document.getElementById('mh-pop'); if (!el || !PV) return;
    var n = per(), L = PV.sl.length, last = Math.max(0, L - n), at = Math.min(PV.at, last); PV.at = at;
    var h = '<div class="bx"><div class="hd"><span class="hand">미리보기</span><b>' + esc(PV.t) + '</b><button class="x" data-p="x" aria-label="닫기">✕</button></div>' +
      '<div class="stage"><button class="arr' + (at > 0 ? '' : ' dis') + '" data-p="prev" aria-label="이전 페이지" style="left:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button><div class="pvrow">';
    PV.sl.slice(at, at + n).forEach(function (u) { h += '<figure><div class="tg"><span style="background:' + PV.c[0] + ';color:' + PV.c[1] + '">' + esc(PV.k) + '</span></div><img src="' + esc(u) + '" alt="' + esc(PV.k) + ' 샘플 페이지"></figure>'; });
    h += '</div><button class="arr' + (at < last ? '' : ' dis') + '" data-p="next" aria-label="다음 페이지" style="right:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button></div>' +
      '<div class="dots">' + PV.sl.map(function (s, i) { return '<i' + (i >= at && i < at + n ? ' class="on"' : '') + '></i>'; }).join('') + '<em>' + (n > 1 ? (at + 1) + '–' + Math.min(at + n, L) : (at + 1)) + ' / ' + L + '쪽</em></div>' +
      '<div class="ft"><a href="' + PV.u + '">상품 보러 가기</a></div></div>';
    el.innerHTML = h;
  }
  function step(d) { if (!PV) return; var n = per(); PV.at = Math.max(0, Math.min(PV.sl.length - n, PV.at + d * n)); drawPv(); }
  function closePv() { var el = document.getElementById('mh-pop'); if (el) { el.style.display = 'none'; el.innerHTML = ''; } PV = null; document.documentElement.style.overflow = ''; }

  function bind() {
    ROOT.addEventListener('click', function (e) {
      var t = e.target.closest('[data-a]'); if (!t || !ROOT.contains(t)) return;
      var a = t.getAttribute('data-a'), v = t.getAttribute('data-v');
      if (a === 'pv') { e.preventDefault(); openPv(+t.getAttribute('data-id')); return; }
      if (a === 'all') S = { g: '', b: -1, ks: [], q: '', open: {} };
      else if (a === 'g') { S.g = S.g === v && S.b < 0 ? '' : v; S.b = -1; S.open = {}; }
      else if (a === 'b') { S.b = +t.getAttribute('data-i'); S.g = BK[S.b].g; S.open = {}; S.open[S.b] = true; }
      else if (a === 'k') { var j = S.ks.indexOf(v); if (j < 0) S.ks.push(v); else S.ks.splice(j, 1); }
      else if (a === 'line') S.ks = S.ks.length === 1 && S.ks[0] === v ? [] : [v];
      else if (a === 'tg') { var i = +t.getAttribute('data-i'); S.open[i] = t.getAttribute('aria-expanded') !== 'true'; }
      else if (a === 'go') { var inp0 = ROOT.querySelector('.sch input'); S.q = inp0 ? inp0.value.trim() : ''; S.open = {}; }
      else if (a === 'drop') {
        if (v === 'g') { S.g = ''; S.b = -1; } else if (v === 'b') S.b = -1; else if (v === 'q') { S.q = ''; var i1 = ROOT.querySelector('.sch input'); if (i1) i1.value = ''; }
        else if (v.indexOf('k:') === 0) S.ks.splice(S.ks.indexOf(v.slice(2)), 1);
      } else return;
      draw();
      if ((a === 'b' || a === 'g' || a === 'line') && window.innerWidth <= 1000) { var mn = ROOT.querySelector('main'); if (mn) mn.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    ROOT.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('bk')) { e.preventDefault(); e.target.click(); } });
    var inp = ROOT.querySelector('.sch input'), tm = 0;
    if (inp) inp.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { S.q = inp.value.trim(); S.open = {}; draw(); }, 200); });
    if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); S.q = inp.value.trim(); S.open = {}; draw(); } });
    document.addEventListener('click', function (e) {
      var el = document.getElementById('mh-pop'); if (!el || !PV) return;
      if (e.target === el) return closePv();
      var b = e.target.closest('[data-p]'); if (!b || !el.contains(b)) return;
      var p = b.getAttribute('data-p'); if (p === 'x') closePv(); else if (p === 'prev') step(-1); else if (p === 'next') step(1);
    });
    document.addEventListener('keydown', function (e) { if (!PV) return; if (e.key === 'Escape') closePv(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); });
    var sx = null;
    document.addEventListener('touchstart', function (e) { if (PV && e.target.closest && e.target.closest('#mh-pop .pvrow')) sx = e.touches[0].clientX; }, { passive: true });
    document.addEventListener('touchend', function (e) { if (sx == null || !PV) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); }, { passive: true });
    var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(drawPv, 150); });
  }

  /* opt = {u:'/textbook1-ybmb'} — 교재 하위 페이지에서 그 교재만 펼쳐 둡니다. 없는 교재면 false */
  window.SLPkgHub = function (box, opt) {
    if (!box || !BK.length) return false;
    opt = opt || {};
    /* opt.gs = ['고1 · 공통영어 1', …] — 학년 · 교재 묶음 페이지(/91 · /146 · /ebs-series-2027)에서 그 묶음만 */
    if (opt.gs) { BK = BK.filter(function (b) { return opt.gs.indexOf(b.g) >= 0; }); if (!BK.length) return false; }
    /* opt.us = ['/ebs-reading-2027-pdf', …] — 교재 페이지 주소로 고르기(연도별 시리즈 페이지) */
    if (opt.us) { BK = BK.filter(function (b) { return opt.us.indexOf(b.u) >= 0; }); if (!BK.length) return false; }
    var PB = -1;
    if (opt.u) { BK.forEach(function (b, i) { if (b.u === opt.u) PB = i; }); if (PB < 0) return false; }
    if (!document.getElementById('tb-css')) { var st = document.createElement('style'); st.id = 'tb-css'; st.textContent = CSS; document.head.appendChild(st); }
    var W = SUPP ? '부교재' : '패키지';
    /* 중등만 있는 묶음(/539 등): 교과서 속 문법뿐이라 6종 라인업 칸 · 고등 안내 문구는 뺍니다. */
    var MID = !SUPP && BK.every(function (b) { return b.m; });
    var SUBT = PB >= 0 ? (SUPP ? BK[PB].t : BK[PB].g + ' ' + BK[PB].t) + ' 자료' : '';
    /* 교재 하위 페이지: 위에 표지 · 안내 상자가 이미 있어 큰 제목 칸 · 검색창은 빼고, 페이지에 h1 이 없을 때만 작은 제목 한 줄 */
    var TOP = PB >= 0 ? (document.querySelector('h1') ? '' : '<h1 class="sub-h">' + esc(SUBT) + '</h1>') : '<div class="top"><div class="eye hand">' + esc(opt.eye || W + ' 자료') + '</div><h1 class="pp">' + esc(opt.t || W + ' 자료 전체 모아보기') + '</h1>' +
      '<div class="sch" role="search"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E4587E" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>' +
      '<input type="search" aria-label="' + W + ' 자료 안에서 찾기" placeholder="' + (SUPP ? '부교재 자료 안에서 찾기 (예: 올림포스 기본1 5강)' : MID ? '패키지 안에서 찾기 (예: 10월 모의고사, 수특라이트)' : '교과서 자료 안에서 찾기 (예: 공통영어1 YBM 박준언 3과)') + '"><button class="go" data-a="go">찾기</button></div>' +
      '<div class="sch-note">' + (SUPP ? '수능특강 · 수특라이트 · 올림포스 자료 · PDF는 바로 다운로드, 한글(HWP)은 편집용' : MID ? '모의고사 올인원 · 수능특강 · 수특라이트 · 올림포스 전범위 패키지 · PDF는 바로 다운로드, 한글(HWP)은 편집용' : '고등 교과서 자료는 쏠북에서, 중학 교과서 속 문법은 여기서 바로 구매해요') + '</div></div>';
    box.innerHTML = '<div id="mh"' + (PB >= 0 ? ' class="sub"' : '') + '>' + TOP +
      '<div class="wrap">' + (MID ? '' : '<div class="line"><div class="line-hd"><span class="hand">Line-up</span><span class="pp">6종 자료 라인업 · 누르면 그 자료만 보여요</span></div><div class="steps"></div></div>') +
      '<div class="body"><nav></nav><main></main></div></div></div>';
    ROOT = box.querySelector('#mh');
    if (PB >= 0) { S.b = PB; S.g = BK[PB].g; S.open[PB] = true; }
    var q = (location.hash.match(/[#&]b=([^&]+)/) || [])[1];
    if (q) { q = decodeURIComponent(q); BK.forEach(function (b, i) { if (b.u === q) { S.b = i; S.g = b.g; S.open[i] = true; } }); }
    bind(); draw();
    return true;
  };
})();
