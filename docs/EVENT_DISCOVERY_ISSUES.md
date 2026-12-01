# イベント取得の課題と、取れている団体の一覧

作成日: 2026-12-01 / 対象: 公開中(ACTIVE)の団体・講師 606 件(団体 427、講師 179)。公開都市 120。

## 1. 目的

定期実行のバッチ(`crawl-events.yml`、毎日 16:00 UTC)で、各団体のイベントが自動で取れる状態にする。そのために、**イベントを機械で読める場所に載っている団体を、新しい町で見つけたい**。

## 2. いまの数字

- 今後のイベントが取れている団体・講師: **212 件(35%)**
- 取れていない団体・講師: **394 件(65%)**

イベントの載っている場所(団体の website 欄で分類)ごとの内訳:

| 場所 | 団体数 | イベントが取れている | 取れていない | 取れている割合 |
|---|---|---|---|---|
| 自サイト | 364 | 73 | 291 | 20% |
| Bam Good Time | 134 | 85 | 49 | 63% |
| Eventbrite | 65 | 41 | 24 | 63% |
| Meetup | 7 | 5 | 2 | 71% |
| SNS | 1 | 0 | 1 | 0% |
| なし | 35 | 8 | 27 | 23% |

## 3. 課題

1. **自サイトの団体でイベントが取れていない。** 自サイトの団体が最も多く、取れている割合は低い。サイトごとにページの作りが違い、汎用の読み取り(JSON-LD、The Events Calendar、日付の書かれた文章)で読めないものが多い。毎週同じ曜日・時刻に開く団体は、サイトの文章から曜日パターンを読み取る(`expand-recurring.mjs`)ことで一部だけ補えている。
2. **イベントの載る先が分かれている。** Bam Good Time、Eventbrite、Meetup、Bookwhen、Calendly、図書館の予約システム、Facebook、Instagram。クローラーが読めるのはこのうち前半だけで、Facebook・Instagram は読めない(ログインが必要で、自動取得は規約上も避けている)。
3. **新しい町の発見が、手作業に寄っている。** Chrome を使った町別の Google 検索(1 町 6〜10 分)は、40 町で 12 件の団体が公開になったが、公開都市は増えなかった(巡回リストの後ろの町ほど小さく、団体が少ない)。
4. **公開に必要な 5 行に届く都市が増えにくい。** 団体が 1 つで、イベント数だけで 5 行に届いている都市がある。イベントが取れなくなると 4 行以下になり、非公開(404)になりうる(猶予は 2026-11-30 に 14 日へ延長した)。
5. **発見した団体の裏取りに手間がかかる。** 団体自身のページで American / NMJL の記述を確認する作業は、私が一件ずつ行っている。

## 4. 方向性(案)

- **発見:** Eventbrite の「町 + mahjong」検索ページを、ブラウザなしで町ごとに 1 回読む。1 ページから 24〜40 件ほどの今後のイベント(名前、日付、会場、町)が取れることを確認した(McKinney 周辺で試した)。American / NMJL / Mahjong 101 などの語で絞り、サイトにない団体を「要確認の候補」として inbox に出す。自動実行は週 1 回程度。
- **取得:** 見つけた団体は、既存の Eventbrite 用クローラーが毎日追いかける。
- **補完:** 図書館の予約システム(LibCal、Communico、Bibliocommons など)の検索、Meetup の地域検索。Eventbrite に載せない団体は、これで拾えるか調べる。
- **既存の団体:** 自サイトで取れていない団体のうち、毎週のパターンが読めるサイトを増やす(約 26 サイトの候補がある)。
- **優先順位:** あと 1〜2 行で公開できる都市(Portland ME、Greensboro NC、Daphne AL、Bakersfield CA など)の確認を、新しい町の発見より先に行う。

## 5. イベントが取れている団体の一覧(212 件)

「→」は、近くの町を束ねた先の都市のページ。「件数」は今後のイベントの数、「次回」は一番近い日付。

| 団体・講師 | 種別 | 町 | 場所 | 件数 | 次回 |
|---|---|---|---|---|---|
| Aldridge Gardens — Mahjong Classes & Open Play (Cynde Morgan) | 団体 | Birmingham, AL | 自サイト | 2 | 2026-12-06 |
| O'Neal Library Mah Jongg Meetup | 団体 | Birmingham, AL | 自サイト | 1 | 2026-12-28 |
| Riverchase United Methodist Church — Mah Jongg Lessons | 団体 | Birmingham, AL | なし | 1 | 2026-12-03 |
| Mahjong with Jami | 団体 | Chelsea, AL(→Birmingham) | Bam Good Time | 1 | 2026-12-07 |
| Bams and Bubbles 251 | 団体 | Daphne, AL | Bam Good Time | 3 | 2026-12-06 |
| Bam Bay Mahj | 団体 | Mobile, AL | Bam Good Time | 1 | 2026-12-19 |
| Dots & Dragons Mahjong | 団体 | Mobile, AL | Bam Good Time | 8 | 2026-12-01 |
| Mobile Mahjong | 団体 | Mobile, AL | Bam Good Time | 12 | 2026-12-01 |
| Bamboo Belles | 団体 | Opelika, AL | Bam Good Time | 6 | 2026-12-01 |
| Crystal Clear Mahj | 団体 | Bryant, AR | Bam Good Time | 6 | 2026-12-01 |
| Rocky Pines Mahjong | 団体 | Salem, AR | Bam Good Time | 14 | 2026-12-01 |
| Mahj Mind | 団体 | Cave Creek, AZ(→Phoenix) | Eventbrite | 4 | 2026-12-06 |
| Gilbert Mahjong Social Club | 団体 | Gilbert, AZ | Bam Good Time | 3 | 2026-12-04 |
| East Valley Mahjong Club | 団体 | Mesa, AZ(→Gilbert) | なし | 1 | 2026-12-02 |
| Mahjong for People who Work | 団体 | Phoenix, AZ | Meetup | 16 | 2026-12-02 |
| North Scottsdale Mahjong Players | 団体 | Scottsdale, AZ | 自サイト | 5 | 2026-12-01 |
| Tucson J Mah Jongg | 団体 | Tucson, AZ | 自サイト | 13 | 2026-12-01 |
| Bird Bam Social | 団体 | Bakersfield, CA | なし | 1 | 2026-12-02 |
| Wine Me Up | 団体 | Bakersfield, CA | Eventbrite | 1 | 2026-12-16 |
| Mahjong at Deena’s, San Diego and North County Coastal | 団体 | Carlsbad, CA | Bam Good Time | 28 | 2026-12-01 |
| Mahjong Republic | 団体 | Carlsbad, CA | 自サイト | 1 | 2026-12-12 |
| Clovis Mahjong Club | 団体 | Clovis, CA(→Fresno) | Bam Good Time | 7 | 2026-12-02 |
| Mahj Club (Sara Linden) | 講師 | Long Beach, CA | 自サイト | 4 | 2026-12-06 |
| Genna Rosenberg - GennComm | 団体 | Los Angeles, CA | Eventbrite | 1 | 2026-12-05 |
| zinqué | 団体 | Los Angeles, CA | Eventbrite | 4 | 2026-12-07 |
| Mahj On My Mind (Marin/SF Bay Area) | 団体 | Marin, CA | 自サイト | 4 | 2027-01-14 |
| JCC East Bay Mah Jongg | 団体 | Oakland, CA | 自サイト | 8 | 2026-12-07 |
| Sheri Graciano | 講師 | Sacramento, CA | 自サイト | 4 | 2027-01-05 |
| Sierra 2 Center Learnery | 団体 | Sacramento, CA | 自サイト | 4 | 2027-01-05 |
| Grace Decker (San Diego American Mah Jongg Meetup) | 講師 | San Diego, CA | なし | 26 | 2026-12-03 |
| Bay Mahj Society | 団体 | San Ramon, CA | Bam Good Time | 8 | 2026-12-01 |
| Mingle Mahjong Club | 団体 | Aurora, CO | Bam Good Time | 7 | 2026-12-01 |
| Colorado Mah Jongg | 団体 | Boulder, CO | Eventbrite | 3 | 2026-12-04 |
| Lucky Tiles South Denver | 団体 | Centennial, CO | Bam Good Time | 8 | 2026-12-01 |
| American Mahjong - COS | 団体 | Colorado Springs, CO | Meetup | 28 | 2026-12-02 |
| Flatirons Flowers Mahjong | 団体 | Denver, CO | Bam Good Time | 33 | 2026-12-01 |
| Darien Library - Play Mah Jongg! | 団体 | Darien, CT(→Greenwich) | 自サイト | 5 | 2026-12-02 |
| Athena Books | 団体 | Greenwich, CT | Eventbrite | 1 | 2026-12-03 |
| Girls Who Mahjong | 講師 | Washington, DC | 自サイト | 3 | 2026-12-06 |
| Levis JCC Phyllis & Harvey Sandler Center - Beginner Mah Jongg | 団体 | Boca Raton, FL | 自サイト | 4 | 2026-12-14 |
| Sparrow & Palm | 団体 | Bonita Springs, FL(→Fort Myers) | Eventbrite | 2 | 2026-12-05 |
| Your Mahjong Mama | 講師 | Fort Lauderdale, FL | 自サイト | 2 | 2026-12-11 |
| The Royal Palm Mahjong Club | 団体 | Fort Myers, FL | Bam Good Time | 10 | 2026-12-02 |
| 904 Mahj (Susan Katz) | 講師 | Jacksonville, FL | なし | 1 | 2026-12-07 |
| Mahjong Social Club Jax | 団体 | Jacksonville, FL | 自サイト | 2 | 2026-12-03 |
| Miami Ironside | 団体 | Miami, FL | Eventbrite | 2 | 2026-12-01 |
| Michael-Ann Russell JCC Mah Jongg | 団体 | Miami, FL | 自サイト | 2 | 2026-12-03 |
| Naples Mahjong | 団体 | Naples, FL | 自サイト | 1 | 2026-12-01 |
| Paradise Coast Mahjong | 団体 | Naples, FL | 自サイト | 11 | 2026-12-02 |
| SWFL Mahjong | 団体 | Naples, FL | 自サイト | 6 | 2026-12-06 |
| Southern Specialty Mahjong Social | 団体 | Navarre, FL | Bam Good Time | 5 | 2026-12-01 |
| Ellora Mahjong | 団体 | Orlando, FL | 自サイト | 2 | 2026-12-16 |
| Mahj & Away | 団体 | Orlando, FL | 自サイト | 3 | 2026-12-01 |
| Bay County Mahj | 団体 | Panama City, FL | Bam Good Time | 23 | 2026-12-01 |
| Life Enrichment Center - Open Play Mah Jongg | 団体 | Tampa, FL | 自サイト | 2 | 2026-12-02 |
| Boca Raton History Museum Mahjong | 団体 | West Palm Beach, FL | 自サイト | 3 | 2026-12-01 |
| Bam Good Time Columbus | 団体 | Columbus, GA | Bam Good Time | 11 | 2026-12-02 |
| City of Johns Creek - Mahjong Mondays | 団体 | Johns Creek, GA(→Roswell) | 自サイト | 4 | 2026-12-07 |
| Johns Creek Mahjong League | 団体 | Johns Creek, GA(→Roswell) | Eventbrite | 2 | 2026-12-01 |
| Coast & Cove Mahjong Social | 団体 | McDonough, GA | Bam Good Time | 5 | 2026-12-03 |
| Southern Sky Mah Jongg Social Club | 団体 | Nashville, GA | Bam Good Time | 11 | 2026-12-01 |
| Newnan Carnegie Library | 団体 | Newnan, GA | Eventbrite | 1 | 2026-12-01 |
| Palmetto Mahj | 団体 | Palmetto, GA(→Newnan) | Bam Good Time | 1 | 2026-12-15 |
| Peachtree City Library | 団体 | Peachtree City, GA(→Newnan) | Eventbrite | 1 | 2026-12-19 |
| The Tiled Sparrow | 団体 | Roswell, GA | Bam Good Time | 4 | 2026-12-07 |
| Moon River Mahjong | 団体 | Savannah, GA | Bam Good Time | 1 | 2026-12-07 |
| Tile & Table Tyrone | 団体 | Tyrone, GA(→Newnan) | Bam Good Time | 9 | 2026-12-01 |
| East Wind-ward Mahjong | 団体 | Kailua, HI | Bam Good Time | 1 | 2026-12-15 |
| Mahjong at the Local | 講師 | Boise, ID | Eventbrite | 5 | 2026-12-05 |
| The Mahjong Society | 団体 | Chicago, IL | 自サイト | 5 | 2026-12-02 |
| Unique Mahjong | 団体 | Elgin, IL | Bam Good Time | 21 | 2026-12-01 |
| Lisa • Blue Tiger Mahj Club | 団体 | Geneva, IL(→Naperville) | Eventbrite | 3 | 2027-01-04 |
| Lisa • Blue Tiger Mahj Club | 団体 | Glen Ellyn, IL(→Downers Grove) | Eventbrite | 1 | 2026-12-09 |
| Colleen Loftus / Mariposa Mahjong | 団体 | Naperville, IL | Eventbrite | 4 | 2026-12-02 |
| North Shore Mahjong | 団体 | North Shore, IL | Bam Good Time | 1 | 2026-12-05 |
| Lakeside Mahjong | 団体 | Wilmette, IL | Bam Good Time | 3 | 2026-12-07 |
| Third Coast Mahjong | 団体 | Wilmette, IL | Bam Good Time | 50 | 2026-12-01 |
| Bradford Memorial Library | 団体 | El Dorado, KS(→Wichita) | Eventbrite | 2 | 2026-12-02 |
| Mahj Haus 502 | 団体 | Louisville, KY | 自サイト | 1 | 2026-12-03 |
| East Bank Regional Library Mah-jong for Fun | 団体 | New Orleans, LA | 自サイト | 6 | 2026-12-01 |
| Bayou Bamboos | 団体 | Slidell, LA(→New Orleans) | Bam Good Time | 4 | 2026-12-05 |
| Crescent & Tile Mahjong Co | 団体 | Slidell, LA(→New Orleans) | Bam Good Time | 18 | 2026-12-01 |
| Tile Society of Acadiana | 団体 | Youngsville, LA | Bam Good Time | 55 | 2026-12-01 |
| Victoria Agnew / The Mahj Millennial | 団体 | Barnstable, MA | Eventbrite | 2 | 2026-12-17 |
| The Mahjmont Society | 団体 | Belmont, MA(→Boston) | Bam Good Time | 10 | 2026-12-02 |
| JCC Greater Boston Drop-in Mah Jongg | 団体 | Boston, MA | 自サイト | 3 | 2027-01-13 |
| Mahjesty Mahjong | 団体 | Cambridge, MA(→Boston) | Eventbrite | 3 | 2026-12-02 |
| Central MA Mahjong | 団体 | Grafton, MA | Bam Good Time | 16 | 2026-12-02 |
| Mindfully Mahjong | 団体 | Ipswich, MA(→Newburyport) | Bam Good Time | 3 | 2026-12-05 |
| Coastal Bubbles Mahjong Society | 団体 | New Bedford, MA | Bam Good Time | 5 | 2026-12-07 |
| Port Social NBPT | 団体 | Newburyport, MA | Bam Good Time | 6 | 2026-12-01 |
| Meet Mahj Repeat | 団体 | North Easton, MA | Bam Good Time | 19 | 2026-12-01 |
| Lets Bam Mahjong | 団体 | Shrewsbury Ma, MA | Bam Good Time | 45 | 2026-12-01 |
| Mahjong at The Hearth | 団体 | Wilmington, MA(→Boston) | Bam Good Time | 6 | 2026-12-07 |
| Howard County Library - Miller Branch Mah Jongg Meet Up | 団体 | Baltimore, MD | 自サイト | 2 | 2026-12-08 |
| The Tiles and Tea Club | 団体 | Baltimore, MD | Eventbrite | 3 | 2026-12-01 |
| The Tiles Social Club | 団体 | Baltimore, MD | Bam Good Time | 15 | 2026-12-01 |
| Delmarva Mahjong Club | 団体 | Berlin, MD | Bam Good Time | 3 | 2026-12-01 |
| The Pink Mahj Squad | 団体 | Havre De Grace, MD | Bam Good Time | 8 | 2026-12-09 |
| Quince Orchard Library Mah Jongg | 団体 | Rockville, MD | 自サイト | 2 | 2026-12-07 |
| Motor City Mahjong | 団体 | Detroit, MI | 自サイト | 1 | 2026-12-10 |
| 468 Urban Winery | 団体 | Portage, MI | Eventbrite | 1 | 2026-12-03 |
| Jennifer / Mahj Nest | 講師 | Minneapolis, MN | 自サイト | 1 | 2026-12-09 |
| Mahj Happy | 講師 | Minneapolis, MN | 自サイト | 1 | 2026-12-08 |
| MN Mahjong - St. Anthony Community Center | 団体 | Minneapolis, MN | 自サイト | 3 | 2027-01-11 |
| TC Metro & Suburban Mah Jongg Club | 団体 | Minneapolis, MN | Meetup | 24 | 2026-12-01 |
| The Club Room | 団体 | Wayzata, MN(→Minneapolis) | Bam Good Time | 3 | 2026-12-03 |
| Four Winds Social Club | 団体 | Clinton, MO | Bam Good Time | 4 | 2026-12-07 |
| COMO Mahjong | 団体 | Columbia, MO | Bam Good Time | 86 | 2026-12-01 |
| Mid Mo Mahjong | 団体 | Columbia, MO | Bam Good Time | 6 | 2026-12-03 |
| The Lucky League | 団体 | Gladstone, MO | Bam Good Time | 60 | 2026-12-01 |
| ShowMe Mahj | 団体 | Hallsville, MO(→Columbia) | Bam Good Time | 1 | 2026-12-07 |
| Johnson County Community College Mah Jongg Courses | 団体 | Kansas City, MO | 自サイト | 2 | 2026-12-07 |
| Pink Feather Society | 団体 | Lees Summit, MO | Bam Good Time | 6 | 2026-12-01 |
| Paisley Boutique | 団体 | Webster Groves, MO(→St. Louis) | Eventbrite | 6 | 2026-12-01 |
| Magnolia Mahjong | 団体 | Lucedale, MS | Bam Good Time | 1 | 2026-12-01 |
| Linda McKnight (MS Mahj) | 講師 | Olive Branch, MS | 自サイト | 2 | 2027-01-31 |
| MS Mahj, LLC | 団体 | Olive Branch, MS | 自サイト | 2 | 2027-01-31 |
| Montana Mahj | 団体 | Billings, MT | Bam Good Time | 8 | 2026-12-07 |
| Queen City Mahjong | 団体 | Charlotte, NC | 自サイト | 4 | 2026-12-02 |
| DSSOLVR Durham | 団体 | Durham, NC | 自サイト | 1 | 2026-12-10 |
| Durham County Library - North Regional Library | 団体 | Durham, NC | 自サイト | 4 | 2026-12-02 |
| Mahjong! at South Regional Library (Durham County) | 団体 | Durham, NC | 自サイト | 1 | 2026-12-30 |
| Pine and Tiles | 講師 | Fayetteville, NC | 自サイト | 2 | 2026-12-01 |
| 919 Mahj Club | 団体 | Goldsboro, NC | Bam Good Time | 15 | 2026-12-02 |
| Creating Mahj & More | 団体 | Goldsboro, NC | Bam Good Time | 6 | 2026-12-11 |
| Temple Emanuel Mah Jongg | 団体 | Greensboro, NC | 自サイト | 2 | 2026-12-02 |
| Jacksonville Mahjong Social Club | 団体 | Jacksonville, NC | Bam Good Time | 8 | 2026-12-01 |
| Dogwood Mahjong Social Club | 団体 | Knightdale, NC | Bam Good Time | 9 | 2026-12-02 |
| Let’s Mahj | 団体 | Raleigh, NC | Bam Good Time | 1 | 2026-12-09 |
| Mah Jongg Mondays (Cary Regional Library) | 団体 | Raleigh, NC | 自サイト | 2 | 2026-12-14 |
| Mahj With R+M | 団体 | Raleigh, NC | Bam Good Time | 3 | 2026-12-07 |
| Mandi McMillan / Mahj with McMillan | 講師 | Raleigh, NC | 自サイト | 4 | 2026-12-13 |
| Club Mahj | 団体 | Omaha, NE | 自サイト | 2 | 2026-12-07 |
| North Hampton Public Library and Cultural Center | 団体 | North Hampton, NH(→Portsmouth) | Eventbrite | 2 | 2026-12-03 |
| Bird Bam Mahjong | 団体 | Portsmouth, NH | Bam Good Time | 36 | 2026-12-01 |
| Keep Mahjing On | 団体 | Farmingdale, NJ | Eventbrite | 5 | 2026-12-01 |
| Mahj on the Rox | 団体 | Franklin Lakes, NJ(→Newark) | Bam Good Time | 1 | 2026-12-09 |
| Sparrow’s | 団体 | Haddonfield, NJ(→Cherry Hill) | Eventbrite | 2 | 2026-12-02 |
| CASA Essex Mahjong | 団体 | Newark, NJ | 自サイト | 1 | 2026-12-03 |
| Wharton Public Library | 団体 | Wharton, NJ(→Newark) | Eventbrite | 1 | 2026-12-01 |
| Bams, Dots and Craks, Oh Mahj! | 団体 | Wyckoff, NJ(→Newark) | Bam Good Time | 3 | 2027-01-05 |
| Las Vegas Mahjong | 団体 | Las Vegas, NV | 自サイト | 35 | 2026-12-01 |
| Paul Nigra Center for Creative Arts | 団体 | Gloversville, NY | Eventbrite | 4 | 2026-12-02 |
| MJ Social | 団体 | Island Park, NY | Bam Good Time | 20 | 2026-12-02 |
| Montauk Mahj | 団体 | Montauk, NY(→Southampton) | Eventbrite | 4 | 2026-12-01 |
| Christina Sethi | 団体 | New York, NY | Eventbrite | 1 | 2026-12-07 |
| Congregation Rodeph Sholom — Mah Jongg (classes + open play) | 団体 | New York, NY | 自サイト | 12 | 2026-12-03 |
| DOROT - Onsite & Special Programs | 団体 | New York, NY | Eventbrite | 1 | 2027-01-05 |
| Montauk Mahj | 団体 | New York, NY | Eventbrite | 1 | 2026-12-09 |
| Salmagundi Club Mahjong Club | 団体 | New York, NY | 自サイト | 3 | 2026-12-03 |
| Royal Palm Mahjong Club NY | 団体 | Oakdale, NY | Bam Good Time | 8 | 2026-12-01 |
| Louis S. Wolk JCC of Greater Rochester | 団体 | Rochester, NY | 自サイト | 3 | 2026-12-01 |
| Mahj Atelier | 団体 | Rye, NY | Bam Good Time | 22 | 2026-12-01 |
| Mahj with Angela | 団体 | Brunswick, OH(→Cleveland) | Eventbrite | 3 | 2026-12-15 |
| sotrudles mahjong | 団体 | Cincinnati, OH | Eventbrite | 4 | 2026-12-01 |
| Cleveland Mahjong Collective | 団体 | Cleveland, OH | 自サイト | 1 | 2026-12-06 |
| Mayfield Village Community Center | 団体 | Cleveland, OH | 自サイト | 2 | 2027-01-07 |
| Southwest Cleveland Mahjong | 団体 | Cleveland, OH | なし | 2 | 2026-12-01 |
| Cap City Mahj | 団体 | Columbus, OH | Eventbrite | 4 | 2026-12-07 |
| Shannon Day Meibers | 団体 | Mason, OH(→Cincinnati) | Eventbrite | 4 | 2026-12-03 |
| Mahj & Bougie | 団体 | Oklahoma City, OK | Bam Good Time | 3 | 2026-12-07 |
| OK LET'S MAHJONG | 団体 | Oklahoma City, OK | 自サイト | 1 | 2026-12-14 |
| Mahjongg Tulsa | 団体 | Tulsa, OK | Meetup | 27 | 2026-12-02 |
| Mahj with Sandy | 団体 | Ashland, OR | Bam Good Time | 2 | 2027-01-11 |
| Eastside Jewish Commons American Mahjong | 団体 | Portland, OR | 自サイト | 1 | 2026-12-03 |
| Karen, Founder of Gracey Tile Club PDX | 団体 | Portland, OR | Eventbrite | 1 | 2026-12-02 |
| Mahj Mojo | 団体 | Carlisle, PA(→Gettysburg) | Bam Good Time | 6 | 2026-12-10 |
| Gems at the J (Kaiserman JCC) | 団体 | Philadelphia, PA | 自サイト | 4 | 2026-12-03 |
| MahjWithLee | 団体 | Philadelphia, PA | 自サイト | 2 | 2026-12-10 |
| Mahjong with Alice | 団体 | Columbia, SC | Bam Good Time | 3 | 2026-12-02 |
| Three Bird Bams | 団体 | Mt. Pleasant, SC(→Charleston) | Bam Good Time | 3 | 2026-12-07 |
| Coastal Carolina Mahjong | 団体 | Myrtle Beach, SC | Bam Good Time | 3 | 2026-12-07 |
| The Sparkle City Magnolia House | 団体 | Spartanburg, SC(→Greenville) | Bam Good Time | 2 | 2027-01-23 |
| The Mahj House | 団体 | Franklin, TN | Bam Good Time | 12 | 2026-12-01 |
| Knox Tiles | 団体 | Knoxville, TN | Bam Good Time | 2 | 2026-12-07 |
| Vicki Campbell / MahJ Memphis | 講師 | Memphis, TN | 自サイト | 5 | 2026-12-06 |
| Brentwood Mah Jongg Club | 団体 | Nashville, TN | 自サイト | 4 | 2026-12-07 |
| Mahjong Night at The Regal Room | 団体 | Nashville, TN | 自サイト | 4 | 2026-12-06 |
| Williamson County Enrichment Center American Mahjong | 団体 | Nashville, TN | 自サイト | 4 | 2026-12-02 |
| St. Maria Goretti Catholic Church - American Mah Jongg | 団体 | Arlington, TX | 自サイト | 1 | 2026-12-01 |
| J Mahj - Aaron Family Jewish Community Center of Dallas | 団体 | Dallas, TX | 自サイト | 1 | 2026-12-01 |
| Mahjong NTX by Briar House | 団体 | Dallas, TX | Eventbrite | 2 | 2026-12-01 |
| Peace Love Mahjong | 団体 | Dallas, TX | 自サイト | 4 | 2026-12-08 |
| Open Play Mahjong with the Texan Trippers | 団体 | Denton, TX | Meetup | 4 | 2026-12-14 |
| The Mahj Clubhouse | 団体 | Fort Worth, TX | 自サイト | 1 | 2027-01-06 |
| Georgetown Mahjong Club | 団体 | Georgetown, TX(→Round Rock) | Bam Good Time | 5 | 2026-12-01 |
| Houston Congregation for Reform Judaism Mah Jongg | 団体 | Houston, TX | 自サイト | 26 | 2026-12-02 |
| Mahj on the Bayou | 団体 | Houston, TX | Bam Good Time | 4 | 2026-12-03 |
| North Texas Mahjong | 団体 | Little Elm, TX(→Denton) | Bam Good Time | 5 | 2026-12-01 |
| Mahj in The Pines | 団体 | Longview, TX | 自サイト | 5 | 2026-12-03 |
| Sparrow & Mahj | 団体 | Marble Falls, TX | Bam Good Time | 5 | 2026-12-01 |
| The Mahj-On Society | 団体 | Mont Belvieu, TX(→Houston) | Bam Good Time | 2 | 2026-12-02 |
| Mahj the Rock | 団体 | Round Rock, TX | Bam Good Time | 3 | 2026-12-03 |
| The Polished Tile | 団体 | San Antonio, TX | 自サイト | 4 | 2026-12-01 |
| UPSIDE on Moore | 団体 | Arlington, VA(→Washington) | 自サイト | 5 | 2026-12-21 |
| Chesapeake Public Library - American Mahjong | 団体 | Chesapeake, VA(→Virginia Beach) | 自サイト | 1 | 2026-12-06 |
| MAHJ FXBG | 団体 | Fredericksburg, VA | Bam Good Time | 2 | 2026-12-18 |
| Blue Ridge Mahj | 団体 | Gainesville, VA | Eventbrite | 5 | 2026-12-02 |
| Blue Ridge Mahj | 団体 | Haymarket, VA | Eventbrite | 2 | 2026-12-03 |
| Old Dominion Mahjong | 団体 | Haymarket, VA | なし | 4 | 2026-12-07 |
| House of Four Winds Mahjong | 団体 | Nokesville, VA(→Gainesville) | Eventbrite | 2 | 2026-12-13 |
| Tiles With Trish | 団体 | Norfolk, VA(→Virginia Beach) | Bam Good Time | 3 | 2026-12-01 |
| The Lucky Sparrow / Emily Cox | 講師 | Richmond, VA | 自サイト | 1 | 2026-12-13 |
| The Bamboo Room | 団体 | Vienna, VA | Bam Good Time | 57 | 2026-12-01 |
| Coastal Virginia Mahjong | 団体 | Virginia Beach, VA | Bam Good Time | 7 | 2026-12-04 |
| Bird Bam Mahj | 団体 | Winchester, VA | Eventbrite | 1 | 2026-12-05 |
| Ohavi Zedek Synagogue Mah Jongg | 団体 | Burlington, VT | 自サイト | 26 | 2026-12-02 |
| Stemma Mahj on Moore | 団体 | Bellingham, WA | Bam Good Time | 2 | 2026-12-14 |
| American Mahjong at the J | 団体 | Seattle, WA | 自サイト | 16 | 2026-12-07 |
| PNW MAHJ | 団体 | Seattle, WA | なし | 4 | 2026-12-02 |
| Green Bay Mahjong Club | 団体 | Green Bay, WI | Eventbrite | 3 | 2026-12-10 |

## 6. イベントが取れていない団体の一覧(394 件)

| 団体・講師 | 種別 | 町 | 場所 | 件数 | 次回 |
|---|---|---|---|---|---|
| Two Dot Mahjongg Community | 団体 | Auburn, AL(→Opelika) | Bam Good Time |  |  |
| All About Mahj Bham, KandB Mahj | 講師 | Birmingham, AL | なし |  |  |
| Katie Moellering | 講師 | Birmingham, AL | なし |  |  |
| Levite JCC Mahjong | 団体 | Birmingham, AL | 自サイト |  |  |
| Tapping Mahjette, Tapping Mahjette LLC, The Tapping Mahjette OMM teacher, The Tapping Mahjette | 講師 | Birmingham, AL | なし |  |  |
| Community Mahjong Bham w/ Tiffany Phillips | 団体 | Inverness, AL(→Birmingham) | Bam Good Time |  |  |
| Tiles by the Water | 団体 | Lake Harding, AL | Bam Good Time |  |  |
| Spring River Mahjong | 団体 | Cherokee Village, AR | Bam Good Time |  |  |
| Kimberly Anderson | 講師 | Little Rock, AR | 自サイト |  |  |
| Little Rock Mahjong | 団体 | Little Rock, AR | 自サイト |  |  |
| Natural State Mahjong | 講師 | Little Rock, AR | 自サイト |  |  |
| LOCO Mahjong Society | 団体 | Lonoke, AR(→Little Rock) | Bam Good Time |  |  |
| Laughing With Friends | 団体 | Mountain Home, AR | Bam Good Time |  |  |
| Mah Jong Social Club | 団体 | Mountain Home, AR | SNS |  |  |
| Lindsey Fraser | 講師 | Rogers, AR | Bam Good Time |  |  |
| Mahjong Mama NWA | 団体 | Rogers, AR | Bam Good Time |  |  |
| Mockingbird & Magnolia Mahjong | 団体 | Rogers, AR | 自サイト |  |  |
| Love to Mahj | 団体 | Phoenix, AZ | Bam Good Time |  |  |
| Mahj Mind | 講師 | Phoenix, AZ | 自サイト |  |  |
| Maj by Daron | 講師 | Phoenix, AZ | 自サイト |  |  |
| Mod Mahj | 講師 | Phoenix, AZ | 自サイト |  |  |
| So Bam Fun Phoenix | 講師 | Phoenix, AZ | 自サイト |  |  |
| Maj by Daron (Daron Barness) | 講師 | Scottsdale, AZ | 自サイト |  |  |
| Phoenix Mahjong Club | 団体 | Scottsdale, AZ | 自サイト |  |  |
| Phoenix Mahjong Club | 講師 | Scottsdale, AZ | 自サイト |  |  |
| Scottsdale Mahjong Society | 団体 | Scottsdale, AZ | 自サイト |  |  |
| Scottsdale Mahjong Society | 講師 | Scottsdale, AZ | 自サイト |  |  |
| Sonoran Mahjong Co. | 講師 | Scottsdale, AZ | 自サイト |  |  |
| American Mah Jongg | 団体 | Alamo, CA(→Oakland) | Bam Good Time |  |  |
| Mahjong OC | 講師 | Anaheim, CA | 自サイト |  |  |
| Bay Area Mahj | 団体 | Danville, CA(→Oakland) | 自サイト |  |  |
| Jean Melgar | 講師 | Danville, CA(→Oakland) | 自サイト |  |  |
| Robert Livermore Community Center - 50+ American Mahjong Drop-In (LARPD) | 団体 | Danville, CA(→Oakland) | 自サイト |  |  |
| Town of Danville Mah Jongg (Introduction to American Mahjong) | 団体 | Danville, CA(→Oakland) | 自サイト |  |  |
| City of Fremont - American Mahjong Basics (Age Well Center) | 団体 | Fremont, CA | 自サイト |  |  |
| Charleston Society | 団体 | Fresno, CA | なし |  |  |
| Fresno Clovis Mahjong Club | 団体 | Fresno, CA | Bam Good Time |  |  |
| Lake Forest American Mahjong Club | 団体 | Lake Forest, CA(→Los Angeles) | Bam Good Time |  |  |
| Alpert Jewish Community Center - American Mah Jongg at the J | 団体 | Long Beach, CA | 自サイト |  |  |
| The Beach Bam Club | 団体 | Long Beach, CA | 自サイト |  |  |
| LA LA Mahjong | 団体 | Los Angeles, CA | 自サイト |  |  |
| LA LA Mahjong | 講師 | Los Angeles, CA | 自サイト |  |  |
| Mahj Vibes Mahjong League | 団体 | Los Angeles, CA | Bam Good Time |  |  |
| Mahjong Smiles | 団体 | Los Angeles, CA | 自サイト |  |  |
| Mahjong Smiles | 講師 | Los Angeles, CA | 自サイト |  |  |
| Modern Mahj | 講師 | Los Angeles, CA | 自サイト |  |  |
| Ronni Rice (Marvelous Mrs Mahj) | 講師 | Los Angeles, CA | 自サイト |  |  |
| Beginner American Mah Jongg — Marinwood Community Center (Carol Neel) | 団体 | Marin, CA | 自サイト |  |  |
| Carol Neel | 講師 | Marin, CA | 自サイト |  |  |
| Palm Desert Library American Mahjongg | 団体 | Palm Desert, CA | 自サイト |  |  |
| Riverside Mahjong Society | 団体 | Riverside, CA | なし |  |  |
| Beginners American Mahjong (BAM!) | 団体 | San Diego, CA | 自サイト |  |  |
| Carol Cohn | 講師 | San Diego, CA | なし |  |  |
| Coastal Mahjong Club of San Diego | 団体 | San Diego, CA | なし |  |  |
| La Jolla Community Center - American Mahjong | 団体 | San Diego, CA | 自サイト |  |  |
| San Diego American Mah Jongg Meetup - Allied Gardens Rec Center | 団体 | San Diego, CA | 自サイト |  |  |
| San Diego American Mah Jongg Meetup - Nobel Rec Center | 団体 | San Diego, CA | 自サイト |  |  |
| Sandra Novack | 講師 | San Diego, CA | なし |  |  |
| Doelger Senior Center - American Mahjong (Daly City) | 団体 | San Francisco, CA | 自サイト |  |  |
| JCCSF Mahjong – Social Play | 団体 | San Francisco, CA | 自サイト |  |  |
| Leslie Friedman | 講師 | San Francisco, CA | 自サイト |  |  |
| Mahj with Molly | 講師 | San Francisco, CA | 自サイト |  |  |
| Mahjong with Kim | 講師 | San Francisco, CA | 自サイト |  |  |
| So Bam Fun San Francisco | 講師 | San Francisco, CA | 自サイト |  |  |
| Stephanie Barmmer (MahjWithMoxi) | 講師 | San Francisco, CA | 自サイト |  |  |
| Toby Salk | 講師 | San Francisco, CA | 自サイト |  |  |
| City of San Jose Mah Jong American Style Open Play (Camden Community Center) | 団体 | San Jose, CA | 自サイト |  |  |
| Temple Emanu-El (Beginner American Mah Jongg Lessons) | 団体 | San Jose, CA | 自サイト |  |  |
| Donna Eschen | 講師 | Santa Maria, CA | なし |  |  |
| 805Mahj | 団体 | Thousand Oaks, CA(→Los Angeles) | Bam Good Time |  |  |
| Mountain Mermaid Mahjong | 講師 | Aurora, CO | 自サイト |  |  |
| Courtney / Front Range Mahjong | 講師 | Colorado Springs, CO | 自サイト |  |  |
| Front Range Mahjong | 団体 | Colorado Springs, CO | 自サイト |  |  |
| 8 Flowers Mahjong | 講師 | Denver, CO | 自サイト |  |  |
| JCC Denver (Beginning Mahjong) | 団体 | Denver, CO | 自サイト |  |  |
| Kim Ruvolo (Mile High Mahjong) | 講師 | Denver, CO | 自サイト |  |  |
| Mahjong Social Club | 団体 | Denver, CO | 自サイト |  |  |
| Mahjong Standard | 団体 | Denver, CO | 自サイト |  |  |
| Rocky Mountain Mahjong | 団体 | Denver, CO | 自サイト |  |  |
| Greater Cheshire Mahjong | 団体 | Cheshire, CT | Bam Good Time |  |  |
| Gold Coast Mahjong Club (Golden Tiles League at Zucchero Cafe) | 団体 | Darien, CT(→Greenwich) | 自サイト |  |  |
| Linda Houde | 講師 | West Hartford, CT | 自サイト |  |  |
| River Bend Bookshop | 団体 | West Hartford, CT | Eventbrite |  |  |
| DC Drop-In Mahjongg | 団体 | Washington, DC | 自サイト |  |  |
| DC Mahj Collective | 団体 | Washington, DC | 自サイト |  |  |
| DC Mahj Collective | 講師 | Washington, DC | 自サイト |  |  |
| Jill T. / The Charleston Coach | 講師 | Washington, DC | 自サイト |  |  |
| Let's Play Mah Jongg | 講師 | Washington, DC | 自サイト |  |  |
| Shop Made in DC | 団体 | Washington, DC | Eventbrite |  |  |
| So Bam Fun | 講師 | Washington, DC | 自サイト |  |  |
| Mid-Atlantic Mahjong | 団体 | Wilmington, DE | Bam Good Time |  |  |
| Mahj on the Beach (Kari Long) | 講師 | Boca Raton, FL | 自サイト |  |  |
| Modern Mahjong - Fort Lauderdale | 団体 | Fort Lauderdale, FL | 自サイト |  |  |
| Robin West | 講師 | Gainesville, FL | 自サイト |  |  |
| Mahjong Learning Table | 団体 | Margate, FL(→Fort Lauderdale) | Bam Good Time |  |  |
| Happy Hour Mahj | 団体 | Miami, FL | Eventbrite |  |  |
| Mahj in Miami | 団体 | Miami, FL | 自サイト |  |  |
| Mahj in Miami | 講師 | Miami, FL | 自サイト |  |  |
| So Bam Fun Miami | 講師 | Miami, FL | 自サイト |  |  |
| Wendy Rudman | 講師 | Miami, FL | なし |  |  |
| Mahjong Cafe | 団体 | Naples, FL | 自サイト |  |  |
| Naples Ladies Mah Jongg (American Version) | 団体 | Naples, FL | Meetup |  |  |
| My Mahjong Room | 団体 | Orlando, FL | Eventbrite |  |  |
| Orlando Mah Jongg Club | 団体 | Orlando, FL | 自サイト |  |  |
| Palm Beach Mahjong | 団体 | Palm Beach Gardens, FL(→West Palm Beach) | 自サイト |  |  |
| The Portal Downtown | 講師 | Panama City, FL | 自サイト |  |  |
| Jewish Federation of Sarasota-Manatee - Mah Jongg 101 | 団体 | Sarasota, FL | 自サイト |  |  |
| Selby Library Mah Jongg for Experienced Players | 団体 | Sarasota, FL | 自サイト |  |  |
| Master Your Mahjong (Gaia Banovich) | 講師 | St. Petersburg, FL(→Tampa) | 自サイト |  |  |
| AR Workshop Tallahassee - Mahjong Open Play & Guided Play | 団体 | Tallahassee, FL | 自サイト |  |  |
| Alice Webb | 講師 | Tampa, FL | 自サイト |  |  |
| Dragons on the Green | 講師 | Tampa, FL | 自サイト |  |  |
| Holly Lewis | 講師 | Tampa, FL | 自サイト |  |  |
| Shanna & Bryan Glazer JCC Mah Jongg Open Play | 団体 | Tampa, FL | 自サイト |  |  |
| South Tampa Mahjong Parlor | 団体 | Tampa, FL | 自サイト |  |  |
| Tampa Mahjong Club | 講師 | Tampa, FL | 自サイト |  |  |
| The Lucky Tile Mah Jongg | 講師 | Tampa, FL | 自サイト |  |  |
| Mah Jongg 101: Beginners (Villages Recreation) | 団体 | The Villages, FL | なし |  |  |
| West Palm Beach Mah Jongg Fever Tournament | 団体 | West Palm Beach, FL | 自サイト |  |  |
| Crak Bam Co | 団体 | Windermere, FL(→Orlando) | Eventbrite |  |  |
| Celesta (House of Mahjong ATL) | 講師 | Atlanta, GA | 自サイト |  |  |
| Katherine Mansfield Fortner (My Magnolia Mahjongg) | 講師 | Atlanta, GA | 自サイト |  |  |
| Le Mahj Club | 団体 | Atlanta, GA | 自サイト |  |  |
| Mahj Studios | 団体 | Atlanta, GA | 自サイト |  |  |
| Kay Bell | 講師 | Canton, GA(→Atlanta) | なし |  |  |
| The Mahjong Circle (Georgiagals Mahjong & Games) | 団体 | Canton, GA(→Atlanta) | 自サイト |  |  |
| Evenings at the Table | 団体 | Cumming, GA(→Roswell) | Bam Good Time |  |  |
| Black Girls Mahjong, Too!- ATL Community | 団体 | Marietta, GA(→Atlanta) | 自サイト |  |  |
| East Wind Social Club | 団体 | Marietta, GA(→Atlanta) | Bam Good Time |  |  |
| Aloha Mahj | 講師 | Kapaa, HI | 自サイト |  |  |
| A Tangle of Yarn - Mahjong Night | 団体 | Des Moines, IA | 自サイト |  |  |
| Juliann Cline / Mahjong Mama DSM | 講師 | Des Moines, IA | 自サイト |  |  |
| North Iowa Mahjong Club | 団体 | Mason City, IA | Bam Good Time |  |  |
| OK LET'S MAHJONG | 講師 | Boise, ID | 自サイト |  |  |
| Farren's at the Inman | 団体 | Champaign, IL | Eventbrite |  |  |
| Grovestone | 団体 | Champaign, IL | Eventbrite |  |  |
| Mahj & Mingle Social Club | 団体 | Chicago, IL | 自サイト |  |  |
| Mahj with Stacey | 講師 | Chicago, IL | なし |  |  |
| The Mahjong Moment - Chicago | 講師 | Chicago, IL | 自サイト |  |  |
| The Mahjong Society | 講師 | Chicago, IL | 自サイト |  |  |
| Colleen Loftus / Mariposa Mahjong | 団体 | Downers Grove, IL | Eventbrite |  |  |
| Angela Buikema | 講師 | Elmhurst, IL(→Downers Grove) | 自サイト |  |  |
| Mahjong Mischief | 団体 | Elmhurst, IL(→Downers Grove) | 自サイト |  |  |
| La La's Mahjong Room | 団体 | Marion, IL | Bam Good Time |  |  |
| Mindful Mah Jongg | 団体 | Naperville, IL | Eventbrite |  |  |
| Birdie Bam | 講師 | Fort Wayne, IN | 自サイト |  |  |
| Two Bamboo Mahjong | 団体 | Fort Wayne, IN | Bam Good Time |  |  |
| 317 Mahj Collective | 団体 | Indianapolis, IN | 自サイト |  |  |
| Fishers Mah Jongg Center | 団体 | Indianapolis, IN | 自サイト |  |  |
| Jaime Keith / Meet at Mahj | 講師 | Indianapolis, IN | 自サイト |  |  |
| Lucky Tiles Mahjong & The Atelier | 講師 | Indianapolis, IN | 自サイト |  |  |
| Fenway Goods & Gifts - Beginner Mahjong | 団体 | Wichita, KS | なし |  |  |
| Green Table Club | 団体 | Wichita, KS | 自サイト |  |  |
| Mod Mahj Wichita (lessons with Emily) | 講師 | Wichita, KS | 自サイト |  |  |
| Mahjong Academy - Mahjong Lexington | 講師 | Lexington, KY | 自サイト |  |  |
| Douglass Community Center American Mah Jongg | 団体 | Louisville, KY | 自サイト |  |  |
| Mahjong Queens | 講師 | Louisville, KY | 自サイト |  |  |
| Sissy W. | 講師 | Louisville, KY | なし |  |  |
| St. Francis in the Fields - Mahjong Monday | 団体 | Louisville, KY | 自サイト |  |  |
| Fleur de Mahj | 団体 | New Orleans, LA | 自サイト |  |  |
| Fleur de Mahj / Sheila | 講師 | New Orleans, LA | 自サイト |  |  |
| New Orleans JCC Mah Jongg | 団体 | New Orleans, LA | 自サイト |  |  |
| 318 Mahjong | 団体 | Shreveport, LA | Bam Good Time |  |  |
| Mad About Mahjong | 団体 | Shreveport, LA | 自サイト |  |  |
| Bay State Bam | 団体 | Boston, MA | 自サイト |  |  |
| Dianne M. | 講師 | Boston, MA | なし |  |  |
| mahjBOS | 講師 | Boston, MA | 自サイト |  |  |
| Mahjong Theory | 講師 | Boston, MA | 自サイト |  |  |
| So Bam Fun Boston | 講師 | Boston, MA | 自サイト |  |  |
| South Shore Mahjong | 講師 | Boston, MA | 自サイト |  |  |
| American Mahjong Retreat at Canyon Ranch Lenox | 団体 | Lenox, MA | 自サイト |  |  |
| Bay State Bam | 団体 | Milford, MA(→Grafton) | Eventbrite |  |  |
| Newbury Town Library Mahjong Meetup | 団体 | Newburyport, MA | 自サイト |  |  |
| Worcester JCC - Mah Jongg | 団体 | Worcester, MA | 自サイト |  |  |
| Bmore Mahjong | 団体 | Baltimore, MD | Bam Good Time |  |  |
| Iris Pressman / Hi Mahj | 講師 | Baltimore, MD | 自サイト |  |  |
| Mahj Mixers Guided Open Play at Ryleigh's Oyster | 団体 | Baltimore, MD | 自サイト |  |  |
| Severna Park Community Center - Mahj in the Park | 団体 | Baltimore, MD | 自サイト |  |  |
| Sultana Community Classroom | 団体 | Chestertown, MD | Eventbrite |  |  |
| Bender JCC of Greater Washington Mah Jongg | 団体 | Rockville, MD | 自サイト |  |  |
| Mahj Over Matter | 団体 | Rockville, MD | 自サイト |  |  |
| Cape Elizabeth Community Services — Learn to Play Mah Jongg | 団体 | Portland, ME | 自サイト |  |  |
| Jewish Community Alliance of Southern Maine — Mah Jongg | 団体 | Portland, ME | 自サイト |  |  |
| Judi Slotsky | 講師 | Portland, ME | 自サイト |  |  |
| The Center (Senior Center Kennebunk) American Mahjong | 団体 | Portland, ME | 自サイト |  |  |
| Ann Arbor Mahjong Club | 団体 | Ann Arbor, MI | 自サイト |  |  |
| Katie Wallace / Motor City Mahjong | 講師 | Detroit, MI | 自サイト |  |  |
| Mah Jongg Mommas | 団体 | Detroit, MI | 自サイト |  |  |
| Mah Jongg Mommas / Jamie Auster | 講師 | Detroit, MI | 自サイト |  |  |
| Mahjong Social Club Michigan | 団体 | Detroit, MI | 自サイト |  |  |
| Westland Public Library American Mah Jongg Open Play | 団体 | Detroit, MI | 自サイト |  |  |
| CR Mahjongg Community | 団体 | Coon Rapids, MN(→Minneapolis) | Bam Good Time |  |  |
| Abbe Blacker | 講師 | Minneapolis, MN | 自サイト |  |  |
| Let’s Learn Mahjong! | 団体 | Minneapolis, MN | Bam Good Time |  |  |
| Lisa-Marie Stienessen / Let's Learn Mahjong! | 講師 | Minneapolis, MN | 自サイト |  |  |
| Minneapolis Mah Jongg Club | 団体 | Minneapolis, MN | 自サイト |  |  |
| Paul Fisher & Katie O'Kane / Northstar Mahjong Society | 講師 | Minneapolis, MN | 自サイト |  |  |
| Serge + Jane Mahjong Parlor | 団体 | Minneapolis, MN | 自サイト |  |  |
| Tarri Levine | 講師 | Minneapolis, MN | 自サイト |  |  |
| The Majh Lodge | 講師 | Minneapolis, MN | 自サイト |  |  |
| The Minneapolis Club Mahjong | 団体 | Minneapolis, MN | 自サイト |  |  |
| 2 Bam Loaves | 講師 | Columbia, MO | 自サイト |  |  |
| Aimee Patton | 講師 | Kansas City, MO | なし |  |  |
| Kansas City Mahjong Club | 団体 | Kansas City, MO | なし |  |  |
| KC Mahjong Club | 講師 | Kansas City, MO | 自サイト |  |  |
| Lauren Sinovic / Kansas City Mahjong | 講師 | Kansas City, MO | 自サイト |  |  |
| Park Hill District Office Mahjong | 団体 | Kansas City, MO | なし |  |  |
| Pinot's Palette Olathe Mahjong 101 | 団体 | Kansas City, MO | 自サイト |  |  |
| 314 Mahjong | 講師 | St. Louis, MO | 自サイト |  |  |
| Ali Salter / Magpie Mahjong | 講師 | St. Louis, MO | 自サイト |  |  |
| Clover Club | 団体 | St. Louis, MO | 自サイト |  |  |
| Magpie Mahjong | 団体 | St. Louis, MO | 自サイト |  |  |
| The Traveling Mahj | 団体 | St. Louis, MO | Bam Good Time |  |  |
| About Bam Time Mahj Parlor | 団体 | D’Iberville, MS(→Ocean Springs) | Bam Good Time |  |  |
| SipGirl Living Mahjong | 団体 | Madison, MS | Bam Good Time |  |  |
| OS Mahj Club | 団体 | Ocean Springs, MS | Bam Good Time |  |  |
| The Tile Parlour | 団体 | Ocean Springs, MS | Bam Good Time |  |  |
| The Velvet Wind | 団体 | Asheville, NC | 自サイト |  |  |
| Wake County, NC | 団体 | Cary, NC(→Raleigh) | Eventbrite |  |  |
| Mahj with Mia | 団体 | Chapel Hill, NC(→Durham) | Bam Good Time |  |  |
| Charlotte Mahjong | 団体 | Charlotte, NC | 自サイト |  |  |
| Charlotte Mahjong | 講師 | Charlotte, NC | 自サイト |  |  |
| Crown & Tile | 団体 | Charlotte, NC | 自サイト |  |  |
| Mahj In The City | 講師 | Charlotte, NC | 自サイト |  |  |
| Mrs. Merriman Mahjong | 講師 | Charlotte, NC | 自サイト |  |  |
| Queen City Mahjong | 講師 | Charlotte, NC | 自サイト |  |  |
| Rack 'n Roll - Mah Jongg Open Play in the QC | 団体 | Charlotte, NC | Meetup |  |  |
| Sparrow Mahjong Club | 団体 | Charlotte, NC | 自サイト |  |  |
| Sparrow Mahjong Club | 講師 | Charlotte, NC | 自サイト |  |  |
| Dana Lange / Learn Mah Jongg | 講師 | Durham, NC | 自サイト |  |  |
| Sparrow and Dragon | 団体 | Greensboro, NC | 自サイト |  |  |
| South Wake Mahj Club | 団体 | Holly Springs, NC(→Raleigh) | Bam Good Time |  |  |
| Beth Meyer Synagogue Mah Jongg Meet-Up | 団体 | Raleigh, NC | 自サイト |  |  |
| BonMahj | 講師 | Raleigh, NC | 自サイト |  |  |
| GatherMahj | 講師 | Raleigh, NC | 自サイト |  |  |
| The Kitchen Table | 団体 | Raleigh, NC | 自サイト |  |  |
| Wake-Up N' Mahj Social Club | 団体 | Raleigh, NC | 自サイト |  |  |
| Mahjongg by MawJayne | 団体 | Washington, NC | Bam Good Time |  |  |
| Camel City Mahjong | 講師 | Winston-Salem, NC | 自サイト |  |  |
| Asian Community and Cultural Center - Mahjong Club | 団体 | Lincoln, NE | 自サイト |  |  |
| Birdie Blue Mahj | 講師 | Lincoln, NE | 自サイト |  |  |
| American Mah Jongg at Camelot | 団体 | Omaha, NE | Bam Good Time |  |  |
| Mahjong with Mary / Mary McBride | 講師 | Omaha, NE | 自サイト |  |  |
| Omahjong | 講師 | Omaha, NE | 自サイト |  |  |
| One Bam | 団体 | Omaha, NE | 自サイト |  |  |
| Diversions Puzzles & Games | 団体 | Portsmouth, NH | 自サイト |  |  |
| Bird Bam Cheers | 団体 | Cherry Hill, NJ | Bam Good Time |  |  |
| The Mahjority | 団体 | Manalapan, NJ | Bam Good Time |  |  |
| Keep Mahjing On | 団体 | Newark, NJ | 自サイト |  |  |
| Shanna Gottlieb | 講師 | Newark, NJ | 自サイト |  |  |
| Mahj N More | 団体 | Whitehouse Station, NJ | Bam Good Time |  |  |
| Cyndi Heller | 講師 | Albuquerque, NM | 自サイト |  |  |
| American Vegas Mahjong Lessons (Jessica Gitlin) | 講師 | Henderson, NV(→Las Vegas) | 自サイト |  |  |
| Albany JCC - Learn to Play Mah Jongg | 団体 | Albany, NY | 自サイト |  |  |
| Rhona Koretzky | 講師 | Albany, NY | 自サイト |  |  |
| Ruth Malka | 講師 | Albany, NY | 自サイト |  |  |
| Vicariously Heidi | 団体 | Albany, NY | Eventbrite |  |  |
| JCC Buffalo Learn to Play Mah Jongg | 団体 | Buffalo, NY | 自サイト |  |  |
| JCC Buffalo Open Play Mah Jongg | 団体 | Buffalo, NY | 自サイト |  |  |
| Macia Sheibley | 講師 | Buffalo, NY | 自サイト |  |  |
| Nancy Esposito | 講師 | Commack, NY | 自サイト |  |  |
| Smithtown Library - Commack Branch Mah Jongg | 団体 | Commack, NY | 自サイト |  |  |
| Sid Jacobson JCC Mah Jongg | 団体 | East Hills, NY(→Island Park) | 自サイト |  |  |
| Town of Hempstead Mah Jongg Classes (Speno Park) | 団体 | East Meadow, NY(→Island Park) | 自サイト |  |  |
| Mahjongg by Annise | 団体 | East Northport, NY | Bam Good Time |  |  |
| Bonnie Tchapraste | 講師 | New York, NY | なし |  |  |
| Bryant Park Mah Jongg Social | 団体 | New York, NY | 自サイト |  |  |
| Congregation Habonim | 団体 | New York, NY | 自サイト |  |  |
| Dillon Freed, Letting Go Center | 団体 | New York, NY | Eventbrite |  |  |
| Ling Maris | 講師 | New York, NY | なし |  |  |
| Mahj Brooklyn | 講師 | New York, NY | 自サイト |  |  |
| Mahj NYC | 団体 | New York, NY | Eventbrite |  |  |
| Rabbi Stacy | 講師 | New York, NY | 自サイト |  |  |
| So Bam Fun New York | 講師 | New York, NY | 自サイト |  |  |
| Sparrow's Nest Studio | 団体 | New York, NY | 自サイト |  |  |
| The Haus of Mahj | 団体 | New York, NY | なし |  |  |
| UES Mahjong | 講師 | New York, NY | 自サイト |  |  |
| John Kinnicutt | 講師 | Rochester, NY | 自サイト |  |  |
| Richard Collier-Morris | 講師 | Rochester, NY | 自サイト |  |  |
| The Modern Mahj | 講師 | Rye, NY | 自サイト |  |  |
| Wainwright House - Open Play Mahj | 団体 | Rye, NY | 自サイト |  |  |
| Quogue Library Mah Jongg | 団体 | Sagaponack, NY(→Southampton) | 自サイト |  |  |
| Saratoga Springs Public Library - Mah Jongg Class | 団体 | Saratoga Springs, NY(→Albany) | 自サイト |  |  |
| Scarsdale Public Library - Mah Jongg Open Play | 団体 | Scarsdale, NY(→Rye) | 自サイト |  |  |
| Southampton Arts Center — Mah Jongg Workshop | 団体 | Southampton, NY | 自サイト |  |  |
| Mahj with Meg | 講師 | Cincinnati, OH | 自サイト |  |  |
| Mrs Mahj | 講師 | Cincinnati, OH | 自サイト |  |  |
| Beachwood Community Center | 団体 | Cleveland, OH | 自サイト |  |  |
| Mahjong IRL - By Erini Heffernan | 団体 | Cleveland, OH | Eventbrite |  |  |
| Mahjong Maison | 講師 | Cleveland, OH | 自サイト |  |  |
| Let's Get Mahj'd | 団体 | Columbus, OH | なし |  |  |
| The Poppy Pair | 団体 | Columbus, OH | 自サイト |  |  |
| The Poppy Pair | 講師 | Columbus, OH | 自サイト |  |  |
| Hannah Newhart (Cleveland Girly Gang) | 団体 | Lakewood, OH(→Cleveland) | Eventbrite |  |  |
| Toledo Lucas County Public Library - Mahjong Club for Adults | 団体 | Toledo, OH | 自サイト |  |  |
| The Lucky Dot Mah Jongg Co. | 団体 | Oklahoma City, OK | Bam Good Time |  |  |
| Beth Pacyk / Bird Bam Beth | 講師 | Portland, OR | 自サイト |  |  |
| Bird Bam Beth | 団体 | Portland, OR | 自サイト |  |  |
| Gracey Tile Club PDX | 団体 | Portland, OR | 自サイト |  |  |
| Jackie / PDX Mahjong Club | 講師 | Portland, OR | 自サイト |  |  |
| Jennifer Yoken | 講師 | Portland, OR | 自サイト |  |  |
| Karen Gracey | 講師 | Portland, OR | 自サイト |  |  |
| Lisa Perrin | 講師 | Portland, OR | 自サイト |  |  |
| Lynne Thompson / Lucky Ducks Mahjong | 講師 | Portland, OR | 自サイト |  |  |
| Mittleman Jewish Community Center Open Play Mah Jongg | 団体 | Portland, OR | 自サイト |  |  |
| PDX Mahjong Club | 団体 | Portland, OR | 自サイト |  |  |
| Rose City Mahjers | 団体 | Portland, OR | Bam Good Time |  |  |
| American Mahjong at Gettysburg Library Open Play | 団体 | Gettysburg, PA | Bam Good Time |  |  |
| Mah Jongg Class | 講師 | Gettysburg, PA | 自サイト |  |  |
| Julie Shuster (Philly Mahj) | 講師 | Philadelphia, PA | 自サイト |  |  |
| Leslie (Mahj and Mingle with Leslie) | 講師 | Philadelphia, PA | 自サイト |  |  |
| Mahjong at Old York Road Temple-Beth Am | 団体 | Philadelphia, PA | 自サイト |  |  |
| Jane S. | 講師 | Pittsburgh, PA | なし |  |  |
| Ashley O'Brien | 講師 | Charleston, SC | 自サイト |  |  |
| Cara Stein | 講師 | Charleston, SC | 自サイト |  |  |
| Debbie Engel | 講師 | Charleston, SC | 自サイト |  |  |
| Holy Mahj - The Card Room | 団体 | Charleston, SC | 自サイト |  |  |
| Mary Ellen Barnwell | 講師 | Columbia, SC | なし |  |  |
| The Bamboo Circle | 団体 | Columbia, SC | Eventbrite |  |  |
| Twyla Stowe | 講師 | Columbia, SC | 自サイト |  |  |
| USC Continuing Education Mah Jongg | 団体 | Columbia, SC | 自サイト |  |  |
| Hilton Head Branch Library Mahjong Club | 団体 | Hilton Head Island, SC | 自サイト |  |  |
| Little Palmetto Mahjong Johns Island | 団体 | Johns Island, SC(→Charleston) | Bam Good Time |  |  |
| Sweet Southern Gals | 団体 | York, SC(→Charlotte) | Eventbrite |  |  |
| Highland Mahjong Club | 団体 | Johnson City, TN | Bam Good Time |  |  |
| Beginner Mah Jongg Lessons at Immaculate Conception Cathedral Church | 団体 | Memphis, TN | 自サイト |  |  |
| Emmanuel Mahjong | 団体 | Memphis, TN | 自サイト |  |  |
| Mah Jongg Lessons at Memphis Chess Club (MS Mahj / Linda McKnight) | 団体 | Memphis, TN | 自サイト |  |  |
| Memphis Jewish Community Center (Mah Jongg classes) | 団体 | Memphis, TN | 自サイト |  |  |
| Pat Ford / MahJ Squad 901 | 講師 | Memphis, TN | 自サイト |  |  |
| Gordon Jewish Community Center Mah Jongg | 団体 | Nashville, TN | 自サイト |  |  |
| Janelle Kraemer / Mahjong with Janelle | 講師 | Nashville, TN | 自サイト |  |  |
| Joy Marini | 講師 | Nashville, TN | 自サイト |  |  |
| Laura Johnson / Mama Mahjong | 講師 | Nashville, TN | 自サイト |  |  |
| Mahj House Society at Fork of the South | 団体 | Nashville, TN | 自サイト |  |  |
| Missy Mahjong LLC | 講師 | Nashville, TN | 自サイト |  |  |
| Robin / Learn to Play MahJongg | 講師 | Nashville, TN | 自サイト |  |  |
| So Bam Fun | 講師 | Nashville, TN | 自サイト |  |  |
| The Mahjong Club | 団体 | Nashville, TN | 自サイト |  |  |
| Arlington Mahj Muddle | 団体 | Arlington, TX | 自サイト |  |  |
| 3 Bee Mahj | 団体 | Austin, TX | なし |  |  |
| Austin Mahjong Social | 団体 | Austin, TX | 自サイト |  |  |
| Austin Mahjong Social | 講師 | Austin, TX | 自サイト |  |  |
| itsamahjing | 団体 | Austin, TX | 自サイト |  |  |
| Mahj House Austin | 団体 | Austin, TX | 自サイト |  |  |
| Steiner Mahjong | 講師 | Austin, TX | 自サイト |  |  |
| Brenham Mahjong | 団体 | Brenham, TX(→Bryan) | Bam Good Time |  |  |
| BCS American Mahjong | 団体 | Bryan, TX | Bam Good Time |  |  |
| Crak Queen Mahjong | 講師 | Dallas, TX | 自サイト |  |  |
| Craks, Bams, and Friends | 講師 | Dallas, TX | 自サイト |  |  |
| Dallas Mahj Club | 団体 | Dallas, TX | 自サイト |  |  |
| Dallas Mahj Club | 講師 | Dallas, TX | 自サイト |  |  |
| Dot Crak Bam Boom | 講師 | Dallas, TX | 自サイト |  |  |
| Mahjong Moore | 講師 | Dallas, TX | 自サイト |  |  |
| Modern Day Mahj | 団体 | Dallas, TX | 自サイト |  |  |
| Modern Day Mahj | 講師 | Dallas, TX | 自サイト |  |  |
| Whit & Whimsy Mahj | 団体 | Dallas, TX | Eventbrite |  |  |
| Winds of Laughter | 団体 | Denton, TX | 自サイト |  |  |
| American Mah Jongg | 団体 | Fort Worth, TX | Bam Good Time |  |  |
| The Bamboo Room | 団体 | Fort Worth, TX | 自サイト |  |  |
| Fast Results Fitness | 団体 | Houston, TX | Eventbrite |  |  |
| Houston Mahjong Club | 団体 | Houston, TX | 自サイト |  |  |
| Jillian / Mahj-el Tov! | 講師 | Houston, TX | 自サイト |  |  |
| Mahjaholic | 講師 | Houston, TX | 自サイト |  |  |
| Mahjong Hustlers | 講師 | Houston, TX | 自サイト |  |  |
| Mahjong Meets Moxie | 講師 | Houston, TX | 自サイト |  |  |
| MAHJQNG | 団体 | Houston, TX | Eventbrite |  |  |
| Marchesa Mahjong | 講師 | Houston, TX | 自サイト |  |  |
| Texas Mahjong League - Bellaire/WestU | 団体 | Houston, TX | 自サイト |  |  |
| That's Amahjzing | 講師 | Houston, TX | 自サイト |  |  |
| The Mahjong House / Stacey White | 講師 | Houston, TX | 自サイト |  |  |
| Longview Mahj Club | 講師 | Longview, TX | 自サイト |  |  |
| Happy Tiles 2 You | 講師 | McKinney, TX(→Dallas) | 自サイト |  |  |
| 4 Blondes Mahjong | 団体 | San Antonio, TX | 自サイト |  |  |
| Encino Library American Mahjong Open Play | 団体 | San Antonio, TX | 自サイト |  |  |
| The Mahj Collective | 団体 | Schulenburg, TX | Eventbrite |  |  |
| IJ & Jeanné Wagner Jewish Community Center Mahjong | 団体 | Salt Lake City, UT | 自サイト |  |  |
| Salt Lake Mahjong Club | 団体 | Salt Lake City, UT | 自サイト |  |  |
| Shop Made in VA | 団体 | Alexandria, VA(→Washington) | Eventbrite |  |  |
| Seniors 55+ BAM too | 団体 | Norfolk, VA(→Virginia Beach) | Bam Good Time |  |  |
| Let's Mahj RVA | 団体 | Richmond, VA | 自サイト |  |  |
| MahjongRVA | 団体 | Richmond, VA | 自サイト |  |  |
| MahjongRVA / Emilie Rabke | 講師 | Richmond, VA | 自サイト |  |  |
| The Bamboo Room/Mama Mahj, LLC | 講師 | Vienna, VA | 自サイト |  |  |
| Lynda Siegel | 講師 | Burlington, VT | 自サイト |  |  |
| Hope Goldberg (Eastside Mahjongg) | 講師 | Seattle, WA | 自サイト |  |  |
| Mah Jongg: American Version (Senior Center of West Seattle) | 団体 | Seattle, WA | 自サイト |  |  |
| American Mah Jongg | 団体 | Lake Geneva, WI | Bam Good Time |  |  |
| Madison School & Community Recreation (MSCR) - American Mahjong | 団体 | Madison, WI | 自サイト |  |  |
| City of Waukesha 55+ — American Mahjong Class & Meet-Ups (Schuetze Rec Center) | 団体 | Milwaukee, WI | なし |  |  |
| Four Winds Lounge | 団体 | Milwaukee, WI | 自サイト |  |  |
| Harry & Rose Samson Family JCC — Mah Jongg | 団体 | Milwaukee, WI | 自サイト |  |  |
| Julie Littman / MKE Mahjong | 講師 | Milwaukee, WI | 自サイト |  |  |
| MKE Mahjong | 団体 | Milwaukee, WI | 自サイト |  |  |
