import { calculateBaziChart, type FiveElement, type Pillar } from "@openfate/bazi-engine";
import "./styles.css";

type StemProfile = { reading: string; symbol: string; headline: string; strength: string; caution: string; roles: string[]; questions: string[]; action: string };

const profiles: Record<string, StemProfile> = {
  甲: { reading: "きのえ", symbol: "大樹", headline: "目標を掲げ、まっすぐ育てる力", strength: "長い時間をかけて物事を育て、方向を示しながら粘り強く進める力があります。", caution: "計画や正しさにこだわると、状況に合わせた方法の変更が遅れることがあります。", roles: ["長期計画", "新しい柱を育てる", "方針を示す"], questions: ["長く育ててきたことは何ですか？", "目標と手段を分けて考えられていますか？"], action: "変えたくない目的を1つ書き、そのために変えてもよい方法を1つ選びましょう。" },
  乙: { reading: "きのと", symbol: "草花", headline: "人とつながり、しなやかに進む力", strength: "周囲をよく見ながら関係をつなぎ、環境に合わせて柔軟に進む力があります。", caution: "相手を優先しすぎると、自分の希望や限界が見えにくくなることがあります。", roles: ["調整役", "顧客との関係づくり", "チーム連携"], questions: ["柔軟に対応したことで助かった場面は？", "今、断ったほうがよいことはありますか？"], action: "引き受けることと、引き受けないことを1つずつ決めましょう。" },
  丙: { reading: "ひのえ", symbol: "太陽", headline: "明るく伝え、人を動かす力", strength: "考えや魅力を外へ伝え、周囲を巻き込みながら始める力があります。", caution: "勢いを優先すると、細部の確認や始めた後の継続が手薄になりがちです。", roles: ["発信", "企画の立ち上げ", "チームを励ます"], questions: ["あなたの言葉で場が明るくなった経験は？", "始めた後を支える人は決まっていますか？"], action: "伝えたいことを1文にし、実行を支えてくれる人に共有しましょう。" },
  丁: { reading: "ひのと", symbol: "灯火", headline: "小さな変化に気づき、深く照らす力", strength: "人や現場を丁寧に見て、見過ごされやすい課題を見つける力があります。", caution: "周囲の空気に影響されすぎたり、慎重になって動き出しが遅くなったりします。", roles: ["個別支援", "品質確認", "課題の早期発見"], questions: ["最近、誰より早く気づいた変化は？", "気遣いと必要な指摘を両立できていますか？"], action: "気づいている小さな違和感を、責めない言葉で1人に伝えましょう。" },
  戊: { reading: "つちのえ", symbol: "山", headline: "安心できる土台をつくる力", strength: "落ち着きと一貫性で信頼を集め、長く続く関係や仕組みを支える力があります。", caution: "変化への対応が遅れたり、責任を抱え込みすぎたりすることがあります。", roles: ["事業の土台づくり", "長期的な信頼", "チームの安定"], questions: ["あなたが安心を与えた場面は？", "守るものと変えるものを分けられていますか？"], action: "今の仕事で守るもの、変えるものを1つずつ書き出しましょう。" },
  己: { reading: "つちのと", symbol: "田畑", headline: "人と仕事を丁寧に育てる力", strength: "知識や経験を吸収し、人や仕事を日々の積み重ねで育てる力があります。", caution: "世話を焼きすぎると、相手の成長機会まで引き受けてしまうことがあります。", roles: ["人材育成", "運用改善", "習慣づくり"], questions: ["時間をかけて育てたものは何ですか？", "助けすぎていることはありませんか？"], action: "自分が代わりにしていることを1つ、相手に任せる準備をしましょう。" },
  庚: { reading: "かのえ", symbol: "鋼", headline: "迷いを整理し、決めて動く力", strength: "原因を切り分け、必要な決断を下して状況を前へ進める力があります。", caution: "結論を急ぐと説明が足りず、強い言い方として受け取られることがあります。", roles: ["意思決定", "危機対応", "改革・立て直し"], questions: ["決断によって前進した経験は？", "判断の理由を相手に説明できていますか？"], action: "決めたいことを1つ選び、理由と影響を短く言葉にしましょう。" },
  辛: { reading: "かのと", symbol: "宝石", headline: "細部を磨き、価値を高める力", strength: "小さな違いに気づき、基準を持って品質や見せ方を整える力があります。", caution: "完成度を求めすぎると、公開や判断の時期を逃すことがあります。", roles: ["品質管理", "ブランドづくり", "文章・デザインの改善"], questions: ["あなたの基準が品質を高めた経験は？", "今の仕事の『完成』をどこに置きますか？"], action: "今日の完成条件を3つに絞り、満たしたら一度外へ出しましょう。" },
  壬: { reading: "みずのえ", symbol: "大河・海", headline: "広く見渡し、人や情報をつなぐ力", strength: "大きな流れを見ながら、人・情報・機会をつなぎ、新しい可能性を広げる力があります。", caution: "興味が広がりすぎると、考えが散らかり実行が追いつかなくなることがあります。", roles: ["事業開発", "情報収集", "人と人をつなぐ"], questions: ["つなぐことで生まれた価値は？", "今月、形にするものを1つ選ぶなら？"], action: "集めた情報の中から、今週試すことを1つだけ選びましょう。" },
  癸: { reading: "みずのと", symbol: "雨", headline: "静かに観察し、積み重ねる力", strength: "小さな変化を見守り、学びや支援をこつこつ積み重ねて深める力があります。", caution: "我慢を重ねると、疲れや困りごとを自分の中にため込みやすくなります。", roles: ["調査・分析", "継続支援", "専門性を深める"], questions: ["小さな積み重ねが育った経験は？", "言葉にできていない困りごとは？"], action: "抱えていることを1つ言葉にし、相談できる相手を決めましょう。" },
};

const elementLabels: Record<FiveElement, string> = { wood: "木", fire: "火", earth: "土", metal: "金", water: "水" };
const polarityLabels = { yang: "陽", yin: "陰" } as const;
const prefectures = [
  ["北海道・札幌",141.3545],["青森県・青森",140.74],["岩手県・盛岡",141.1527],["宮城県・仙台",140.8719],["秋田県・秋田",140.1024],["山形県・山形",140.3633],["福島県・福島",140.4676],
  ["茨城県・水戸",140.4468],["栃木県・宇都宮",139.8836],["群馬県・前橋",139.0608],["埼玉県・さいたま",139.6489],["千葉県・千葉",140.1233],["東京都",139.6503],["神奈川県・横浜",139.638],
  ["新潟県・新潟",139.0232],["富山県・富山",137.2137],["石川県・金沢",136.6562],["福井県・福井",136.2216],["山梨県・甲府",138.5684],["長野県・長野",138.1812],["岐阜県・岐阜",136.7607],["静岡県・静岡",138.3831],["愛知県・名古屋",136.9066],
  ["三重県・津",136.5086],["滋賀県・大津",135.8686],["京都府・京都",135.7681],["大阪府・大阪",135.5023],["兵庫県・神戸",135.1955],["奈良県・奈良",135.8048],["和歌山県・和歌山",135.1675],
  ["鳥取県・鳥取",134.2383],["島根県・松江",133.0505],["岡山県・岡山",133.9344],["広島県・広島",132.4553],["山口県・山口",131.4714],["徳島県・徳島",134.5593],["香川県・高松",134.0466],["愛媛県・松山",132.7657],["高知県・高知",133.5311],
  ["福岡県・福岡",130.4017],["佐賀県・佐賀",130.3009],["長崎県・長崎",129.8777],["熊本県・熊本",130.7079],["大分県・大分",131.6126],["宮崎県・宮崎",131.4239],["鹿児島県・鹿児島",130.5571],["沖縄県・那覇",127.6809],
] as const;

const form = document.querySelector<HTMLFormElement>("#chart-form")!;
const result = document.querySelector<HTMLElement>("#result")!;
const unknownTime = document.querySelector<HTMLInputElement>("#unknown-time")!;
const timeInput = document.querySelector<HTMLInputElement>("#birth-time")!;
const birthplace = document.querySelector<HTMLSelectElement>("#birthplace")!;

birthplace.innerHTML = prefectures.map(([name, longitude], index) => `<option value="${longitude}"${index === 0 ? " selected" : ""}>${name}</option>`).join("");
unknownTime.addEventListener("change", () => { timeInput.disabled = unknownTime.checked; timeInput.required = !unknownTime.checked });

function pillarCard(label: string, pillar: Pillar | null, emphasized = false) {
  if (!pillar) return `<article class="pillar-card unknown"><p>${label}</p><strong>不明</strong><small>出生時刻が不明のため表示しません</small></article>`;
  return `<article class="pillar-card${emphasized ? " emphasized" : ""}"><p>${label}</p><strong>${pillar.ganZhi}</strong><span><b>${pillar.stem}</b>（${elementLabels[pillar.element]}）＋ <b>${pillar.branch}</b>（${elementLabels[pillar.branchElement]}）</span>${emphasized ? "<small>日干は左側の文字です</small>" : ""}</article>`;
}

function elementChart(pillars: Array<Pillar | null>) {
  const counts: Record<FiveElement, number> = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  pillars.forEach(pillar => { if (pillar) { counts[pillar.element]++; counts[pillar.branchElement]++ } });
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  return (Object.keys(counts) as FiveElement[]).map(element => `<div class="element-row element-${element}"><span>${elementLabels[element]}</span><div class="element-track"><i style="width:${total ? Math.max(4, counts[element] / total * 100) : 0}%"></i></div><b>${counts[element]}</b></div>`).join("");
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const date = document.querySelector<HTMLInputElement>("#birth-date")!.value.split("-").map(Number);
  const time = timeInput.value.split(":").map(Number);
  const gender = document.querySelector<HTMLSelectElement>("#gender")!.value as "male" | "female";
  const useTrueSolar = document.querySelector<HTMLSelectElement>("#solar-time")!.value === "true";
  const dayBoundaryMode = document.querySelector<HTMLSelectElement>("#day-boundary")!.value as "MIDNIGHT_00" | "ZI_HOUR_23";
  const placeName = birthplace.selectedOptions[0]?.textContent ?? "出生地";
  try {
    const chart = calculateBaziChart({ year: date[0], month: date[1], day: date[2], ...(unknownTime.checked ? {} : { hour: time[0], minute: time[1] }), gender, timezone: 9, longitude: Number(birthplace.value), enableTrueSolarTime: useTrueSolar, dayBoundaryMode });
    const p = chart.pillars;
    const profile = profiles[chart.dayMaster.char];
    const inputText = `${date[0]}年${date[1]}月${date[2]}日${unknownTime.checked ? "・時刻不明" : ` ${String(time[0]).padStart(2,"0")}:${String(time[1]).padStart(2,"0")}`}／${placeName}`;
    const solarNote = useTrueSolar && chart.solarTimeInfo ? `真太陽時 ${chart.solarTimeInfo.trueSolarTime} に補正` : "日本標準時で計算";
    result.innerHTML = `<div class="result-wrap">
      <div class="result-header"><p class="step">RESULT</p><h2>あなたの日干は「${chart.dayMaster.char}」です</h2><p>${inputText}</p><div class="daymaster-badge"><strong>${chart.dayMaster.char}</strong><span>${profile.reading}・${profile.symbol}<br>${elementLabels[chart.dayMaster.element]}の${polarityLabels[chart.dayMaster.polarity]}</span></div><p class="result-lead">${profile.headline}</p></div>
      <section class="result-card"><div class="card-heading"><span>1</span><div><h3>命式を確認する</h3><p>四柱は、生まれた年・月・日・時を干支で表したものです。</p></div></div><div class="pillar-grid">${pillarCard("年柱",p.year)}${pillarCard("月柱",p.month)}${pillarCard("日柱",p.day,true)}${pillarCard("時柱",p.hour)}</div><p class="helper">このツールでは、まず日柱の天干である「日干」を、自分の持ち味を考える入口として使います。命式だけで性格や将来を断定するものではありません。</p></section>
      <section class="result-card"><div class="card-heading"><span>2</span><div><h3>仕事での持ち味を考える</h3><p>当てはまる部分を、これまでの経験と照らし合わせてください。</p></div></div><div class="two-column"><div><h4>活かしやすい力</h4><p>${profile.strength}</p><div class="tag-list">${profile.roles.map(role => `<span>${role}</span>`).join("")}</div></div><div class="caution"><h4>行き過ぎたときの注意</h4><p>${profile.caution}</p></div></div></section>
      <section class="result-card"><div class="card-heading"><span>3</span><div><h3>五行の並びを見る</h3><p>各柱の天干と地支を、木・火・土・金・水に分けた単純集計です。</p></div></div><div class="element-chart">${elementChart([p.year,p.month,p.day,p.hour])}</div><p class="helper">数が多い・少ないだけで吉凶や能力は決まりません。命式全体を読むには、季節や蔵干、通変星なども含めた専門的な検討が必要です。</p></section>
      <section class="result-card reflection-card"><div class="card-heading"><span>4</span><div><h3>現実と照らし合わせる</h3><p>占いの言葉を答えにせず、問いに変えてみましょう。</p></div></div><ol>${profile.questions.map(question => `<li>${question}</li>`).join("")}</ol><div class="action-box"><span>今日の小さな一歩</span><strong>${profile.action}</strong></div></section>
      <section class="judgment-box"><h3>最後の判断は、自分へ戻す</h3><div><span>四柱推命から得た視点</span><b>＋</b><span>現実の事実と数字</span><b>＋</b><span>自分の意思</span></div><p>命式は判断材料の一つです。重要な経営判断は、市場・資金・契約・人材などの事実を確認し、必要に応じて専門家へ相談したうえで決めてください。</p></section>
      <details class="conditions"><summary>今回の計算条件</summary><p>${solarNote}／日付の切り替え：${dayBoundaryMode === "MIDNIGHT_00" ? "0時" : "23時（子初換日）"}／性別：${gender === "male" ? "男性" : "女性"}</p></details>
      <div class="result-actions"><button id="print-result" type="button" class="primary-button">結果を印刷・PDF保存</button><button id="edit-input" type="button" class="secondary-button">入力を変更する</button></div></div>`;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelector<HTMLButtonElement>("#print-result")?.addEventListener("click", () => window.print());
    document.querySelector<HTMLButtonElement>("#edit-input")?.addEventListener("click", () => form.scrollIntoView({ behavior: "smooth", block: "center" }));
  } catch (error) {
    result.hidden = false;
    result.innerHTML = `<div class="error-box"><h2>計算できませんでした</h2><p>入力内容を確認して、もう一度お試しください。</p><small>${error instanceof Error ? error.message : "不明なエラー"}</small></div>`;
  }
});
