import { useState } from "react";

const DAYS_JA = ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"];
const DAY_THEMES = [
  { bg: "#ff7b7b", light: "#fff0f0", emoji: "☀️" },
  { bg: "#7b9fff", light: "#f0f3ff", emoji: "🌙" },
  { bg: "#ffaa44", light: "#fff5e8", emoji: "🔥" },
  { bg: "#4ecba8", light: "#edfaf5", emoji: "💧" },
  { bg: "#5bbfee", light: "#eef8ff", emoji: "🌲" },
  { bg: "#e07bcc", light: "#fdf0fb", emoji: "✨" },
  { bg: "#7bc4e0", light: "#eef7ff", emoji: "🪐" },
];

const ERAS = [
  { name: "令和", offset: 2018 },
  { name: "平成", offset: 1988 },
  { name: "昭和", offset: 1925 },
  { name: "大正", offset: 1911 },
  { name: "明治", offset: 1867 },
];

const EVENTS = {
  2025: "大阪・関西万博が開催",
  2024: "能登半島地震が発生（1月1日）",
  2023: "WBCで日本代表が世界一に",
  2022: "北京冬季オリンピック開催",
  2021: "東京2020オリンピックが開催",
  2020: "新型コロナウイルスが世界的に流行",
  2019: "令和に改元（5月1日）",
  2018: "西日本豪雨が発生",
  2017: "九州北部豪雨が発生",
  2016: "熊本地震が発生",
  2015: "マイナンバー制度が導入",
  2014: "消費税が8%に引き上げ",
  2013: "富士山がユネスコ世界遺産に登録",
  2012: "東京スカイツリーが開業",
  2011: "東日本大震災が発生（3月11日）",
  2010: "はやぶさが小惑星のサンプルを持ち帰る",
  2009: "民主党が政権交代を実現",
  2008: "北京オリンピック開催・リーマンショック発生",
  2007: "郵政民営化がスタート",
  2006: "トリノ冬季オリンピック開催",
  2005: "愛知万博（愛・地球博）が開催",
  2004: "新潟県中越地震が発生",
  2003: "イラク戦争が始まる",
  2002: "日韓共催でFIFAワールドカップ開催",
  2001: "米国同時多発テロ事件発生（9月11日）",
  2000: "シドニーオリンピック開催・ミレニアム迎える",
  1999: "欧州統一通貨ユーロが誕生",
  1998: "長野冬季オリンピック開催",
  1997: "消費税が5%に・香港が中国に返還",
  1996: "アトランタオリンピック開催",
  1995: "阪神・淡路大震災発生・地下鉄サリン事件",
  1994: "村山富市内閣が発足",
  1993: "Jリーグが開幕",
  1992: "バルセロナオリンピック開催",
  1991: "ソビエト連邦が崩壊",
  1990: "東西ドイツが統一",
  1989: "平成に改元・ベルリンの壁崩壊",
  1988: "青函トンネルが開業",
  1987: "国鉄が分割民営化されJRグループ発足",
  1986: "チェルノブイリ原子力発電所事故発生",
  1985: "日航ジャンボ機墜落事故発生",
  1984: "ロサンゼルスオリンピック開催",
  1983: "東京ディズニーランドが開園",
  1982: "500円硬貨が発行",
  1981: "スペースシャトル初飛行",
  1980: "モスクワオリンピック（日本はボイコット）",
  1979: "イラン革命・第2次石油危機",
  1978: "成田空港（新東京国際空港）が開港",
  1977: "王貞治が世界本塁打記録756号を達成",
  1976: "ロッキード事件で田中角栄元首相逮捕",
  1975: "沖縄国際海洋博覧会開催",
  1974: "田中角栄首相が金脈問題で辞任",
  1973: "第4次中東戦争勃発・石油ショック",
  1972: "日中国交正常化・札幌冬季オリンピック開催",
  1971: "沖縄返還協定調印",
  1970: "大阪万博（日本万国博覧会）開催",
  1969: "アポロ11号が月面着陸",
  1968: "メキシコオリンピック開催",
  1967: "東南アジア諸国連合（ASEAN）設立",
  1966: "ビートルズが来日公演",
  1965: "日韓基本条約締結",
  1964: "東京オリンピック開催・東海道新幹線開業",
  1963: "ケネディ大統領暗殺事件",
  1962: "キューバ危機が発生",
  1961: "ベルリンの壁が建設される",
  1960: "日米安全保障条約改定（安保闘争）",
  1959: "伊勢湾台風が上陸",
  1958: "東京タワー完成",
  1957: "ソ連が人工衛星スプートニク1号打ち上げ",
  1956: "日本が国際連合に加盟",
  1955: "自由民主党が結成（55年体制）",
  1954: "第五福竜丸がビキニ環礁核実験に被曝",
  1953: "NHKテレビ放送開始",
  1952: "連合国軍占領終了・日本が主権を回復",
  1951: "サンフランシスコ平和条約調印",
  1950: "朝鮮戦争勃発",
  1949: "中華人民共和国が成立",
  1948: "大韓民国・朝鮮民主主義人民共和国が成立",
  1947: "日本国憲法が施行",
  1946: "日本国憲法が公布",
  1945: "第二次世界大戦終結・広島・長崎に原爆投下",
  1944: "ノルマンディー上陸作戦（Dデイ）",
  1943: "イタリアが連合国に降伏",
  1942: "ミッドウェー海戦が起こる",
  1941: "太平洋戦争勃発（真珠湾攻撃）",
  1940: "日独伊三国同盟が結ばれる",
  1939: "第二次世界大戦勃発",
  1938: "国家総動員法が公布",
  1937: "日中戦争が始まる",
  1936: "ベルリンオリンピック開催・二・二六事件",
  1935: "天皇機関説問題が起こる",
  1934: "函館大火が発生",
  1933: "日本が国際連盟を脱退",
  1932: "五・一五事件で犬養毅首相暗殺",
  1931: "満州事変勃発",
  1930: "昭和恐慌が深刻化",
  1929: "世界恐慌が始まる",
  1928: "普通選挙法による初の総選挙",
  1927: "昭和金融恐慌が起こる",
  1926: "昭和に改元（12月25日）",
  1925: "普通選挙法・治安維持法が制定",
  1924: "第二次護憲運動が起こる",
  1923: "関東大震災が発生（9月1日）",
  1922: "ソビエト連邦（ソ連）が成立",
  1921: "原敬首相が暗殺される",
  1920: "国際連盟が発足",
  1919: "パリ講和会議・ベルサイユ条約調印",
  1918: "米騒動が起こる・第一次世界大戦終結",
  1917: "ロシア革命が起こる",
  1916: "ベルダンの戦いが起こる",
  1915: "日本が中国に二十一か条の要求",
  1914: "第一次世界大戦勃発",
  1913: "大正政変（第一次護憲運動）",
  1912: "大正に改元・タイタニック号沈没",
  1911: "辛亥革命が起こる・関税自主権を回復",
  1910: "韓国併合が行われる",
  1909: "伊藤博文が暗殺される",
  1908: "戊申詔書が発布",
  1907: "ハーグ密使事件が起こる",
  1906: "南満州鉄道株式会社が設立",
  1905: "日露戦争終結（ポーツマス条約）",
  1904: "日露戦争勃発",
  1903: "ライト兄弟が動力飛行に成功",
  1902: "日英同盟が締結",
  1901: "八幡製鉄所が操業開始",
  1900: "義和団の乱が起こる",
  1899: "文官任用令が改正",
  1898: "米西戦争が起こる",
  1897: "金本位制が確立",
  1896: "第1回近代オリンピックがアテネで開催",
  1895: "日清戦争終結（下関条約）",
  1894: "日清戦争勃発",
  1893: "独立協会が設立",
  1892: "第2回総選挙で激しい選挙干渉",
  1891: "大津事件が起こる",
  1890: "第1回帝国議会が開会",
  1889: "大日本帝国憲法発布",
  1888: "枢密院が設置",
  1887: "保安条例が公布",
  1886: "ノルマントン号事件が起こる",
  1885: "内閣制度が創設・初代首相に伊藤博文",
  1884: "秩父事件が起こる",
  1883: "鹿鳴館が開館",
  1882: "日本銀行が設立",
  1881: "国会開設の勅諭が出される",
  1880: "国会期成同盟が結成",
  1879: "琉球藩を廃し沖縄県が設置",
  1878: "竹橋事件が起こる",
  1877: "西南戦争が起こる",
  1876: "廃刀令が出される",
  1875: "樺太・千島交換条約が締結",
  1874: "民撰議院設立建白書が提出",
  1873: "地租改正が行われる",
  1872: "新橋〜横浜間に日本初の鉄道開業",
  1871: "廃藩置県が行われる",
  1870: "電信線が初めて東京〜横浜間に開通",
  1869: "版籍奉還が行われる",
  1868: "明治維新・明治に改元",
};

function getEventForYear(year) {
  if (EVENTS[year]) return EVENTS[year];
  const keys = Object.keys(EVENTS).map(Number).sort((a, b) => Math.abs(a - year) - Math.abs(b - year));
  return `${keys[0]}年: ${EVENTS[keys[0]]}（近い年の出来事）`;
}

export default function App() {
  const [mode, setMode] = useState("western");
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [era, setEra] = useState("令和");
  const [eraYear, setEraYear] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  function calculate() {
    setError("");
    setResult(null);
    let date, westernYear;

    if (mode === "western") {
      const y = parseInt(year), m = parseInt(month), d = parseInt(day);
      if (!y || !m || !d || m < 1 || m > 12 || d < 1 || d > 31) {
        setError("正しい日付を入力してください 📅"); return;
      }
      date = new Date(y, m - 1, d);
      westernYear = y;
    } else {
      const ey = parseInt(eraYear), m = parseInt(month), d = parseInt(day);
      if (!ey || !m || !d || m < 1 || m > 12 || d < 1 || d > 31) {
        setError("正しい日付を入力してください 📅"); return;
      }
      const eraObj = ERAS.find(e => e.name === era);
      date = new Date(eraObj.offset + ey, m - 1, d);
      westernYear = eraObj.offset + ey;
    }

    if (isNaN(date.getTime())) { setError("無効な日付です"); return; }

    const dayIndex = date.getDay();
    const event = getEventForYear(westernYear);
    setResult({ dayIndex, dayName: DAYS_JA[dayIndex], westernYear, event, date });
  }

  const theme = result ? DAY_THEMES[result.dayIndex] : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f0f4fa",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'M PLUS Rounded 1c', 'Noto Sans JP', sans-serif",
      padding: "24px 16px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700;900&display=swap');
        * { box-sizing: border-box; }
        input, select { outline: none; font-family: inherit; }
        .tab-btn { transition: all 0.25s cubic-bezier(.34,1.56,.64,1); cursor: pointer; border: none; }
        .tab-btn:hover { transform: translateY(-2px); }
        .go-btn { transition: all 0.2s cubic-bezier(.34,1.56,.64,1); cursor: pointer; border: none; }
        .go-btn:hover:not(:disabled) { transform: translateY(-3px) scale(1.02); box-shadow: 0 10px 28px rgba(74,111,165,0.4) !important; }
        .go-btn:active:not(:disabled) { transform: scale(0.97); }
        .go-btn:disabled { opacity: 0.7; cursor: not-allowed; }
        .float-in { animation: floatIn 0.5s cubic-bezier(.34,1.56,.64,1) both; }
        @keyframes floatIn { from{opacity:0;transform:translateY(30px) scale(0.92);}to{opacity:1;transform:translateY(0) scale(1);} }
        .shake { animation: shakeAnim 0.45s ease; }
        @keyframes shakeAnim { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)} }
        input[type=number]::-webkit-inner-spin-button { opacity: 0.4; }
        .input-f { transition: border-color 0.2s, box-shadow 0.2s; }
        .input-f:focus { border-color: #4a6fa5 !important; box-shadow: 0 0 0 3px rgba(74,111,165,0.15) !important; }
        @keyframes spin { from{transform:rotate(0deg);}to{transform:rotate(360deg);} }
        .spinner { animation: spin 0.9s linear infinite; display: inline-block; }
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.5;} }
        .pulsing { animation: pulse 1.4s ease-in-out infinite; }
      `}</style>

      <div style={{ width: "100%", maxWidth: 450 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <div style={{ fontSize: 52, marginBottom: 30 }}>🗓️</div>
          <h1 style={{
            margin: 0, fontSize: 30, fontWeight: 900,
            color: "#4a6fa5", letterSpacing: "0.04em", lineHeight: 1.4,
            marginBottom: 0,
          }}>曜日・出来事 調べ</h1>
          <p style={{ color: "#8a9ab8", fontSize: 13, marginTop: 0, marginBottom: 0, fontWeight: 500 }}>
            日付を入れると曜日とその年の出来事がわかるよ！
          </p>
        </div>

        {/* Input card */}
        <div style={{
          background: "#fff", borderRadius: 28, padding: "26px 26px 22px",
          boxShadow: "0 4px 24px rgba(100,120,180,0.1)",
          border: "1px solid #e4e9f4",
        }}>
          {/* Tabs */}
          <div style={{
            display: "flex", gap: 8, marginBottom: 20,
            background: "#eef1f9", borderRadius: 16, padding: 5,
          }}>
            {[["western", "🌍 西暦"], ["japanese", "🗾 和暦"]].map(([val, label]) => (
              <button key={val} className="tab-btn"
                onClick={() => { setMode(val); setResult(null); setError(""); }}
                style={{
                  flex: 1, padding: "10px 0", borderRadius: 12,
                  background: mode === val ? "#4a6fa5" : "transparent",
                  color: mode === val ? "#fff" : "#7a8ab0",
                  fontWeight: mode === val ? 700 : 500, fontSize: 14,
                  boxShadow: mode === val ? "0 3px 10px rgba(74,111,165,0.3)" : "none",
                }}>{label}</button>
            ))}
          </div>

          {/* Inputs */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16, alignItems: "flex-end" }}>
            {mode === "western" ? (
              <div style={{ flex: 2.4 }}>
                <label style={lbl}>📅 年</label>
                <input type="number" value={year} onChange={e => setYear(e.target.value)}
                  placeholder="例: 1990" className="input-f" style={inp()} />
              </div>
            ) : (<>
              <div style={{ flex: 2 }}>
                <label style={lbl}>🏯 元号</label>
                <select value={era} onChange={e => setEra(e.target.value)}
                  className="input-f" style={{ ...inp(), cursor: "pointer" }}>
                  {ERAS.map(e => <option key={e.name}>{e.name}</option>)}
                </select>
              </div>
              <div style={{ flex: 1.4 }}>
                <label style={lbl}>📅 年</label>
                <input type="number" value={eraYear} onChange={e => setEraYear(e.target.value)}
                  placeholder="3" className="input-f" style={inp()} />
              </div>
            </>)}
            <div style={{ flex: 1.2 }}>
              <label style={lbl}>🌸 月</label>
              <input type="number" value={month} onChange={e => setMonth(e.target.value)}
                placeholder="月" min={1} max={12} className="input-f" style={inp()} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={lbl}>☀️ 日</label>
              <input type="number" value={day} onChange={e => setDay(e.target.value)}
                placeholder="日" min={1} max={31} className="input-f" style={inp()} />
            </div>
          </div>

          <button className="go-btn" onClick={calculate} style={{
            width: "100%", padding: "15px",
            background: "#4a6fa5",
            borderRadius: 16, color: "#fff",
            fontSize: 17, fontWeight: 900, letterSpacing: "0.12em",
            boxShadow: "0 4px 16px rgba(74,111,165,0.35)",
          }}>
            🔍 調べる！
          </button>

          {error && (
            <div className="shake" key={error} style={{
              marginTop: 12, padding: "11px 16px", borderRadius: 14,
              background: "#fff3f3", border: "1.5px solid #ffb3b3",
              color: "#e05555", fontSize: 13, textAlign: "center", fontWeight: 700,
            }}>{error}</div>
          )}
        </div>

        {/* Result */}
        {result && (
          <div className="float-in" key={result.dayName + result.westernYear} style={{
            marginTop: 18, borderRadius: 28, overflow: "hidden",
            boxShadow: "0 6px 30px rgba(100,120,180,0.12)",
          }}>
            <div style={{
              background: theme.bg, padding: "30px 24px 26px",
              textAlign: "center", position: "relative", overflow: "hidden",
            }}>
              <div style={{ position:"absolute", top:-20, left:-20, width:100, height:100, borderRadius:"50%", background:"rgba(255,255,255,0.12)" }} />
              <div style={{ position:"absolute", bottom:-15, right:-10, width:70, height:70, borderRadius:"50%", background:"rgba(255,255,255,0.1)" }} />
              <div style={{ fontSize: 56, marginBottom: 6, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.15))", position:"relative" }}>
                {theme.emoji}
              </div>
              <div style={{
                fontSize: 46, fontWeight: 900, color: "#fff",
                textShadow: "0 3px 14px rgba(0,0,0,0.15)", letterSpacing: "0.06em",
                position: "relative",
              }}>{result.dayName}</div>
              <div style={{
                color: "rgba(255,255,255,0.9)", fontSize: 14,
                fontWeight: 600, letterSpacing: "0.1em",
                background: "rgba(0,0,0,0.1)", display: "inline-block",
                padding: "4px 14px", borderRadius: 20, marginTop: 10,
              }}>
                {result.date.getFullYear()}年 {result.date.getMonth() + 1}月 {result.date.getDate()}日
              </div>
            </div>

            <div style={{ background: "#fff", padding: "22px 24px 26px" }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                background: theme.light, color: theme.bg,
                border: `1.5px solid ${theme.bg}44`,
                borderRadius: 12, padding: "5px 14px",
                fontSize: 12, fontWeight: 700, marginBottom: 14, letterSpacing: "0.06em",
              }}>
                ✨ {result.westernYear}年の出来事
              </div>
              <div style={{
                background: "#fafbff", borderRadius: 14, padding: "16px 18px",
                border: "1px solid #e8edf5",
                fontSize: 15, color: "#444", lineHeight: 1.75,
                fontWeight: 500, letterSpacing: "0.03em",
              }}>
                {result.event}
              </div>
              <div style={{ color: "#c0c8d8", fontSize: 11, marginTop: 10, textAlign: "right" }}>
                ✦ AIが生成した情報です
              </div>
            </div>
          </div>
        )}

        <p style={{ textAlign: "center", color: "#c0c8d8", fontSize: 11, marginTop: 14, letterSpacing: "0.05em" }}>
          明治元年（1868年）以降の日付に対応
        </p>
      </div>
    </div>
  );
}

const lbl = { display: "block", marginBottom: 5, fontSize: 11, fontWeight: 700, color: "#8a9abb", letterSpacing: "0.08em" };
const inp = () => ({
  width: "100%", background: "#f7f9fd",
  border: "1.5px solid #dde3f0", borderRadius: 12,
  padding: "10px 10px", color: "#333", fontSize: 14, fontWeight: 600,
});
