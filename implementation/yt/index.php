<?php
// 274 링크 페이지 채널별 짧은 주소: /yt/ → /link/ (utm_source=youtube)
header('X-Robots-Tag: noindex, nofollow', true);
header('Cache-Control: no-store, max-age=0', true);
header('Location: https://www.superplanning.co.kr/link/?utm_source=youtube&utm_medium=profile&utm_campaign=link_page', true, 302);
exit;
