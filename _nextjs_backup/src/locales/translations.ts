export type Language = "ja" | "en" | "th";

export interface TranslationDict {
  nav: {
    home: string;
    services: string;
    pricing: string;
    works: string;
    blog: string;
    company: string;
    contact: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaFree: string;
    ctaLine: string;
    ctaContact: string;
  };
  services: {
    title: string;
    subtitle: string;
    web: string;
    webDesc: string;
    system: string;
    systemDesc: string;
    seo: string;
    seoDesc: string;
    maintenance: string;
    maintenanceDesc: string;
    ctaDetail: string;
    webSub: string[];
    systemSub: string[];
    seoSub: string[];
    maintenanceSub: string[];
  };
  whyUs: {
    title: string;
    subtitle: string;
    reason1Title: string;
    reason1Desc: string;
    reason2Title: string;
    reason2Desc: string;
    reason3Title: string;
    reason3Desc: string;
    reason4Title: string;
    reason4Desc: string;
  };
  flow: {
    title: string;
    subtitle: string;
    steps: {
      title: string;
      desc: string;
    }[];
  };
  pricing: {
    title: string;
    subtitle: string;
    starterTitle: string;
    starterPrice: string;
    starterPeriod: string;
    starterDesc: string;
    starterFeatures: string[];
    standardTitle: string;
    standardPrice: string;
    standardPeriod: string;
    standardDesc: string;
    standardFeatures: string[];
    maintenanceTitle: string;
    maintenancePrice: string;
    maintenancePeriod: string;
    maintenanceDesc: string;
    maintenanceFeatures: string[];
    ctaContact: string;
    ctaMore: string;
    tableTitle: string;
    tableFeatures: string;
    tableStarter: string;
    tableStandard: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  works: {
    title: string;
    subtitle: string;
    preparing: string;
    preparingDesc: string;
    ctaHome: string;
  };
  blog: {
    title: string;
    subtitle: string;
    categories: string[];
    readMore: string;
    recentTitle: string;
    posts: {
      id: string;
      title: string;
      excerpt: string;
      date: string;
      category: string;
      content: string;
    }[];
  };
  company: {
    title: string;
    subtitle: string;
    operatorLabel: string;
    operatorValue: string;
    businessLabel: string;
    businessValue: string;
    addressLabel: string;
    addressValue: string;
    contactLabel: string;
    contactValue: string;
    missionTitle: string;
    missionDesc: string;
    securityTitle: string;
    securityDesc: string;
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    company: string;
    email: string;
    tel: string;
    service: string;
    servicePlaceholder: string;
    serviceWeb: string;
    serviceSystem: string;
    serviceSeo: string;
    serviceMaintenance: string;
    budget: string;
    budgetPlaceholder: string;
    budgetStarter: string;
    budgetStandard: string;
    budgetCustom: string;
    content: string;
    submit: string;
    sending: string;
    reqName: string;
    reqEmail: string;
    invalidEmail: string;
    reqTel: string;
    reqService: string;
    reqBudget: string;
    reqContent: string;
    successTitle: string;
    successDesc: string;
    close: string;
    securityNotice: string;
    formError: string;
  };
  support: {
    badge: string;
    title: string;
    description: string;
    problemsTitle: string;
    problemsSubtitle: string;
    items: {
      problem: string;
      solutionTitle: string;
      solutionDesc: string;
    }[];
  };
  footer: {
    desc: string;
    rights: string;
    sns: string;
  };
}

export const translations: Record<Language, TranslationDict> = {
  ja: {
    nav: {
      home: "ホーム",
      services: "サービス",
      pricing: "料金",
      works: "制作実績",
      blog: "ブログ",
      company: "事業者情報",
      contact: "お問い合わせ",
    },
    hero: {
      badge: "Japan & Thailand Premium Web Agency",
      title: "あなたのビジネスを世界へ。",
      subtitle: "SEO・セキュリティ・多言語対応を備えた高品質ホームページ制作とシステム開発を、手の届く価格で提供します。",
      ctaFree: "無料相談",
      ctaLine: "LINE相談",
      ctaContact: "お問い合わせ",
    },
    services: {
      title: "サービス紹介",
      subtitle: "ビジネスの成長を加速させるWebソリューション",
      web: "ホームページ制作",
      webDesc: "コーポレートサイト、LP、多言語サイトなど、成果に繋がる高品質なWebサイトをデザインから一貫して制作します。",
      system: "システム開発",
      systemDesc: "顧客管理、見積・在庫管理、RFQ管理など、業務効率を最大化するオーダーメイドのシステムを開発します。",
      seo: "SEO対策",
      seoDesc: "徹底的なキーワード設計、表示速度の高速化、Google登録支援を行い、検索順位とサイト流入数を強化します。",
      maintenance: "保守管理",
      maintenanceDesc: "定期バックアップ、セキュリティ監視、コンテンツ更新、トラブル対応まで、安全なサイト運用を保証します。",
      ctaDetail: "詳細を見る",
      webSub: ["コーポレートサイト", "ランディングページ(LP)", "ポートフォリオサイト", "多言語サイト(日英タイ)"],
      systemSub: ["顧客管理(CRM)", "見積管理システム", "RFQ(見積依頼)管理", "在庫・発注管理"],
      seoSub: ["キーワード調査・設計", "サイト表示速度の高速化", "内部SEOコード最適化", "Google Console登録支援"],
      maintenanceSub: ["24時間セキュリティ監視", "定期データバックアップ", "コンテンツ更新・修正", "ドメイン・SSL管理"],
    },
    whyUs: {
      title: "選ばれる理由",
      subtitle: "選ばれるのは、明確な強みと徹底した顧客志向があるからです",
      reason1Title: "低価格でスタート可能",
      reason1Desc: "不要なコストを徹底的に削減し、小規模事業者や個人事業主でも手軽に高品質なサイトを立ち上げられるプランをご用意。",
      reason2Title: "SEO対策標準搭載",
      reason2Desc: "Google Lighthouseで高得点を目指すコード設計、基本のSEOメタ設定をすべてのサイトに標準で施します。",
      reason3Title: "セキュリティ対策標準対応",
      reason3Desc: "常時SSL化、不正アクセス防止、フォームのスパム防止(reCAPTCHA等)を施し、脆弱性からサイトを守ります。",
      reason4Title: "多言語対応 (日本語・英語・タイ語)",
      reason4Desc: "タイ進出企業やグローバルな取引を行う事業者に向け、ネイティブ翻訳対応の多言語サイトをスムーズに構築します。",
    },
    flow: {
      title: "制作フロー",
      subtitle: "ヒアリングから公開、その後の保守まで誠実にお手伝いします",
      steps: [
        { title: "STEP 1. ヒアリング", desc: "お客様の目的、ターゲット、課題について詳しくお伺いします。" },
        { title: "STEP 2. 提案・見積もり", desc: "最適なサイト構成、システム要件と共に見積もりを提示します。" },
        { title: "STEP 3. デザイン作成", desc: "Apple風の高級感あるミニマルなデザイン案を作成し、すり合わせます。" },
        { title: "STEP 4. 開発・コーディング", desc: "Next.js / TypeScriptなどの最新技術で、高速で安全なサイトを構築します。" },
        { title: "STEP 5. 動作テスト", desc: "各種スマホ、PC、ブラウザで表示崩れやフォームの動作テストを行います。" },
        { title: "STEP 6. 公開・納品", desc: "サーバー設定等を行い、本番公開。ソースコードや管理画面を引き渡します。" },
        { title: "STEP 7. 保守サポート", desc: "公開後のセキュリティ監視やバックアップ、軽微な修正をサポートします。" },
      ],
    },
    pricing: {
      title: "料金プラン",
      subtitle: "明瞭でリーズナブルな価格設定。ご予算に合わせたカスタマイズも可能です。",
      starterTitle: "スタータープラン",
      starterPrice: "4,900 THB",
      starterPeriod: "〜",
      starterDesc: "LPやシンプルな紹介サイトなど、初期費用を抑えて素早くビジネスを始めたい方に最適です。",
      starterFeatures: ["最大3ページまで", "お問い合わせフォーム", "SSL化(HTTPS対応)", "スマートフォン完全最適化", "SEO基本設定"],
      standardTitle: "スタンダードプラン",
      standardPrice: "14,900 THB",
      standardPeriod: "〜",
      standardDesc: "ブログでの集客や複数サービスを詳しく紹介したい、本格的なコーポレートサイトに最適です。",
      standardFeatures: [
        "5〜10ページ程度",
        "ブログ・お知らせ機能",
        "SNS連携設定",
        "SEO高度設計(構造化データ)",
        "多言語切り替え機能(日英タイ)",
      ],
      maintenanceTitle: "保守プラン",
      maintenancePrice: "1,000 THB",
      maintenancePeriod: " / 月〜",
      maintenanceDesc: "定期的なアップデートやバックアップ、万が一の障害対応を代行する安心のサポートです。",
      maintenanceFeatures: ["自動バックアップ", "セキュリティパッチ適用", "軽微なテキスト・画像修正(月3回まで)", "ドメイン・DNS保守サポート"],
      ctaContact: "このプランで相談する",
      ctaMore: "料金表の詳細を見る",
      tableTitle: "プラン機能比較",
      tableFeatures: "機能・サービス",
      tableStarter: "スターター",
      tableStandard: "スタンダード",
      faqTitle: "よくあるご質問",
      faqs: [
        { q: "タイ国外（日本など）からの依頼も可能ですか？", a: "はい、可能です。ZoomやLINE等を活用し、オンラインでヒアリングから納品まで完結させることができます。" },
        { q: "多言語対応はどのように行われますか？", a: "日本語、英語、タイ語に対応可能です。お客様で翻訳データをご用意いただくか、弊社側でプロ翻訳を手配することも可能です（要別途見積）。" },
        { q: "開発後の月額保守は強制ですか？", a: "いいえ、強制ではありません。ご自身で保守・運用される場合は保守費用はかかりません。安全な運用とセキュリティ確保のために保守プランへの加入をおすすめしております。" },
      ],
    },
    works: {
      title: "制作実績",
      subtitle: "これまでにお手伝いしたプロジェクトのご紹介",
      preparing: "現在制作実績を準備中",
      preparingDesc: "現在、実績の公開準備を行っております。完了次第、業種・課題・改善結果を含めた事例をこちらに掲載いたします。個別での実績開示をご希望の場合はお問い合わせください。",
      ctaHome: "ホームに戻る",
    },
    blog: {
      title: "ブログ・お役立ち情報",
      subtitle: "Web制作、SEO対策、最新のAI活用、タイ起業に関する知見を発信します",
      categories: ["すべて", "ホームページ制作", "SEO", "AI活用", "起業・タイビジネス"],
      readMore: "記事を読む",
      recentTitle: "最新の投稿",
      posts: [
        {
          id: "post-1",
          title: "タイ進出企業がホームページ制作で絶対に外せない3つのポイント",
          excerpt: "日本とタイではインターネット環境や検索行動が異なります。タイ市場で成功するために必要なWebサイトの要件を分かりやすく解説します。",
          date: "2026.06.15",
          category: "起業・タイビジネス",
          content: "タイ市場への進出に際し、現地の顧客やパートナーを獲得するための第一歩がホームページ（コーポレートサイト）の作成です。しかし、日本のサイトをそのまま翻訳するだけでは成果は出ません。\n\n**1. タイ語・英語・日本語の多言語対応**\nタイではビジネスの場面で英語が広く使われます。ターゲット層に合わせて多言語を切り替えられる設計が信頼感を高めます。\n\n**2. モバイルファーストと表示速度の高速化**\nタイではインターネットアクセスの大半がスマートフォンからです。3G/4G環境でもストレスなく瞬時に表示される最適化が必須です。\n\n**3. 現地SNS(Facebook・LINE)との連携**\nタイではホームページ以上にお問い合わせやカスタマーサポートでFacebook MessengerやLINE Official Accountが重視されます。これらをトップページやCTAエリアに適切に配置することがコンバージョン（問い合わせ）獲得に不可欠です。"
        },
        {
          id: "post-2",
          title: "Next.js 15とTailwind CSSで作る！2026年最新の高速Webサイト設計",
          excerpt: "Google Lighthouseで90点以上を獲得するために必要な、Next.jsの最新機能とTailwind CSSを使ったフロントエンドの実装方法を解説します。",
          date: "2026.06.10",
          category: "ホームページ制作",
          content: "Webサイトの表示速度は、ユーザー体験（UX）だけでなく、SEOの評価基準（Core Web Vitals）においても極めて重要です。\n\n**Next.js 15 App Routerの利点**\n最新のNext.js 15はサーバーコンポーネント(RSC)がデフォルトであり、ブラウザへ送るJavaScriptを最小化できます。これにより初期ローディングが劇的に向上します。\n\n**Tailwind CSS v4の超高速ビルド**\nTailwind CSS v4は、エンジンがフルスクラッチで再設計され、ビルドパフォーマンスが向上しました。未使用のCSSをパージし、読み込むCSSファイルを極限まで軽量化します。\n\n**画像最適化と遅延読み込み**\n`next/image`を使用することで、画像をWebPなどの最新フォーマットに自動変換し、デバイスサイズに応じた最適な解像度で配信できます。これによりLighthouseの「Performance」スコアで95点以上を安定して記録可能です。"
        },
        {
          id: "post-3",
          title: "中小企業・個人事業主のための「実用的なAI・ChatGPT活用術」",
          excerpt: "日々のルーティン業務やメール作成、簡単なコード作成など、今すぐ業務に取り入れられるAIツールの活用事例を紹介します。",
          date: "2026.06.01",
          category: "AI活用",
          content: "AI技術の発展により、これまで外注していた作業や、時間のかかっていたデスクワークを大幅に効率化できるようになりました。\n\n**1. 多言語メールの作成と翻訳**\n日本語で箇条書きした内容をChatGPTに渡すだけで、ビジネスマナーに則った英語やタイ語のメールを瞬時に生成できます。\n\n**2. ブログやSNS投稿の構成案作成**\nSEOを意識したキーワード選定や、記事のアウトライン作成にAIを活用することで、執筆時間を半分以下に削減できます。\n\n**3. 社内データの簡易分析と集計**\nCSV形式の売上データや問い合わせデータをアップロードし、「今月の売上の特徴を箇条書きでまとめて」と指示するだけで、高度なデータ分析と視覚化が可能です。"
        }
      ]
    },
    company: {
      title: "事業者情報",
      subtitle: "高品質なソリューションを、誠実なパートナーシップと共に。",
      operatorLabel: "事業者名",
      operatorValue: "Web&System Solution Thailand (個人事業)",
      businessLabel: "事業内容",
      businessValue: "ホームページ制作、ランディングページ(LP)制作、多言語サイト構築、業務システム開発、SEO対策支援、Webサイト保守管理・運用代行",
      addressLabel: "所在地",
      addressValue: "バンコク、タイ (日本国内対応も可能)",
      contactLabel: "連絡先",
      contactValue: "info@websystem-th.com / 公式LINE: @websystem-th",
      missionTitle: "私たちのミッション",
      missionDesc: "「手の届く価格で、高品質なWebソリューションを。」\n\nホームページは作って終わりではありません。お客様のビジネスが成長し、世界へ広がるための架け橋となるために、最新の技術を詰め込んだ高速で安全なWebサイトを圧倒的な高コスパで提供いたします。個人事業だからこそできる、フットワークの軽さと柔軟できめ細やかなサポートをお約束します。",
      securityTitle: "セキュリティと信頼性の担保",
      securityDesc: "すべての開発案件において、XSS（クロスサイトスクリプティング）、CSRF（クロスサイトリクエストフォージェリ）、SQLインジェクション等の主要な脆弱性対策を標準で実施しています。また、SSLの導入やreCAPTCHAによるスパム対策、安全なバックアップ体制の構築まで、お客様が安心してビジネスに専念できる環境を提供します。",
    },
    contact: {
      title: "お問い合わせ",
      subtitle: "お見積もりのご相談、無料相談のご予約などお気軽にご連絡ください。",
      name: "お名前",
      company: "会社名（任意）",
      email: "メールアドレス",
      tel: "電話番号",
      service: "ご希望のサービス",
      servicePlaceholder: "選択してください",
      serviceWeb: "ホームページ制作",
      serviceSystem: "システム開発",
      serviceSeo: "SEO対策",
      serviceMaintenance: "保守管理・その他",
      budget: "ご予算",
      budgetPlaceholder: "選択してください",
      budgetStarter: "〜 10,000 THB",
      budgetStandard: "10,000 〜 30,000 THB",
      budgetCustom: "30,000 THB 〜 （オーダーメイド）",
      content: "お問い合わせ内容",
      submit: "送信する",
      sending: "送信中...",
      reqName: "お名前を入力してください。",
      reqEmail: "メールアドレスを入力してください。",
      invalidEmail: "正しいメールアドレスを入力してください。",
      reqTel: "電話番号を入力してください。",
      reqService: "ご希望のサービスを選択してください。",
      reqBudget: "ご予算を選択してください。",
      reqContent: "お問い合わせ内容を入力してください。",
      successTitle: "お問い合わせを送信しました",
      successDesc: "お問い合わせいただきありがとうございます。ご入力いただいたメールアドレスに自動返信メールを送信しました。内容を確認の上、通常24時間以内に担当者よりご連絡いたします。",
      close: "閉じる",
      securityNotice: "※このフォームはSSL暗号化通信に対応し、XSSおよびCSRF対策を実施しています。",
      formError: "送信エラーが発生しました。時間をおいて再度お試しください。",
    },
    support: {
      badge: "スモールビジネス支援",
      title: "私たちは、小さな一歩を踏み出す人を応援します",
      description: "個人事業主や小規模事業者、地域のお店、そして新しいスタートアップ。私たちは、限られた予算のなかでも一切の妥協をしない高品質なホームページ制作とシステム開発を提供し、皆様のビジネスの成長と世界への挑戦を強力に支えます。",
      problemsTitle: "このようなお悩みはありませんか？",
      problemsSubtitle: "多くの小規模事業者が直面するWebの課題と、私たちの解決策",
      items: [
        {
          problem: "初期費用が高すぎて、ホームページやシステム制作を諦めている",
          solutionTitle: "月額定額プラン ＆ 圧倒的コストパフォーマンス",
          solutionDesc: "初期費用を極限まで抑えた「スタータープラン（4,900 THB〜）」や「スタンダードプラン」をご用意。無駄な開発工程をカットし、高品質でありながらスタートしやすい料金設定を実現しました。"
        },
        {
          problem: "サイトを立ち上げても検索結果に表示されず、アクセスが集まらない",
          solutionTitle: "検索に強い！SEO対策・高速化の標準搭載",
          solutionDesc: "すべてのサイトにGoogle推奨の内部SEO設計と表示速度の高速化を標準で施します。検索エンジンからのアクセス流入を高め、新規顧客の獲得に直結させます。"
        },
        {
          problem: "多言語対応（日本語・英語・タイ語）やタイ現地での集客方法が分からない",
          solutionTitle: "シームレスな多言語切り替え ＆ 現地SNS連携",
          solutionDesc: "タイ市場に特化した日英タイの多言語対応をスムーズに実装可能。タイで最も主流な問い合わせ窓口である「LINE」や「Facebook」との連携も標準で最適化します。"
        },
        {
          problem: "納品後のセキュリティ対策やトラブル対応、更新作業ができるか不安",
          solutionTitle: "24時間監視のセキュリティ対策 ＆ 万全の保守プラン",
          solutionDesc: "常時SSL化、不正アクセス防止、フォームのスパム防止はもちろん、万が一の自動バックアップや急なコンテンツ修正も代行する「保守プラン」で、Webに詳しくない方でも安心です。"
        }
      ]
    },
    footer: {
      desc: "手の届く価格で、高品質なWebソリューションを。日本・タイを中心にグローバルなビジネス展開をサポートします。",
      rights: "© 2026 Web&System Solution Thailand. All rights reserved.",
      sns: "公式SNS",
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      pricing: "Pricing",
      works: "Works",
      blog: "Blog",
      company: "About",
      contact: "Contact",
    },
    hero: {
      badge: "Japan & Thailand Premium Web Agency",
      title: "Bring Your Business to the World.",
      subtitle: "High-performance website development and system building with built-in SEO, top-tier security, and multilingual support, at an affordable price.",
      ctaFree: "Free Consultation",
      ctaLine: "LINE Chat",
      ctaContact: "Contact Us",
    },
    services: {
      title: "Our Services",
      subtitle: "Web Solutions to Accelerate Your Business Growth",
      web: "Website Production",
      webDesc: "We create corporate sites, landing pages, and multilingual portals designed for conversions, managing everything from design to release.",
      system: "System Development",
      systemDesc: "We develop customized management systems (CRM, inventory, estimation, RFQ) that optimize your workflow and reduce manual labor.",
      seo: "SEO Optimization",
      seoDesc: "Increase search rankings and organic traffic with deep keyword design, high page speeds, and Google Search Console integration.",
      maintenance: "Maintenance",
      maintenanceDesc: "We guarantee peace of mind with regular backups, security monitoring, prompt text updates, and fast troubleshooting.",
      ctaDetail: "Learn More",
      webSub: ["Corporate Sites", "Landing Pages (LP)", "Portfolio Sites", "Multilingual Sites (EN, JP, TH)"],
      systemSub: ["Customer Management (CRM)", "Quotation Systems", "RFQ (Request for Quote) Pipelines", "Inventory & Order Tracking"],
      seoSub: ["Keyword Research", "Page Speed Optimization", "On-Page SEO Structure", "Google Indexing Setup"],
      maintenanceSub: ["24/7 Security Monitoring", "Regular Offsite Backups", "Content Updates", "Domain & SSL Maintenance"],
    },
    whyUs: {
      title: "Why Choose Us",
      subtitle: "We combine technical excellence with transparency and dedication to your business",
      reason1Title: "Affordable Startup Costs",
      reason1Desc: "By streamlining our development flow, we provide professional, top-tier websites at budget-friendly rates for small businesses.",
      reason2Title: "Standard SEO Ready",
      reason2Desc: "Every site we build is coded for high Lighthouse scores, fast load times, and structured metadata for search engines.",
      reason3Title: "Robust Security Built-in",
      reason3Desc: "Protect your site against malicious attacks with SSL encryption, XSS/CSRF protections, and reCAPTCHA spam filtering.",
      reason4Title: "Multilingual Support",
      reason4Desc: "Perfect for Japanese companies entering Thailand or global projects. Switch between English, Japanese, and Thai seamlessly.",
    },
    flow: {
      title: "Development Flow",
      subtitle: "A smooth, step-by-step process from initial consultation to final release",
      steps: [
        { title: "STEP 1. Listening & Analysis", desc: "We discuss your goals, target audience, and business challenges in detail." },
        { title: "STEP 2. Proposal & Quote", desc: "We present a structured layout proposal with a transparent, fixed-price quote." },
        { title: "STEP 3. Design Creation", desc: "We design a luxury, modern Apple-like minimal mockup and refine it with you." },
        { title: "STEP 4. Coding & Development", desc: "Using modern Next.js / TypeScript, we build a lightning-fast, secure website." },
        { title: "STEP 5. Quality Testing", desc: "We verify the responsiveness and behavior across all main browsers and phone models." },
        { title: "STEP 6. Launch & Delivery", desc: "We configure the domain/server, launch the site live, and hand over access keys." },
        { title: "STEP 7. Maintenance & Support", desc: "We monitor performance, run automatic backups, and assist with future edits." },
      ],
    },
    pricing: {
      title: "Pricing Plans",
      subtitle: "Simple, transparent pricing. Custom packages are available based on your budget.",
      starterTitle: "Starter Plan",
      starterPrice: "4,900 THB",
      starterPeriod: " ~",
      starterDesc: "Perfect for landing pages, portfolio sites, or small businesses wanting an elegant online presence quickly.",
      starterFeatures: ["Up to 3 pages", "Standard Contact Form", "SSL (HTTPS) Encryption", "Mobile-Responsive Design", "Basic SEO Metadata"],
      standardTitle: "Standard Plan",
      standardPrice: "14,900 THB",
      standardPeriod: " ~",
      standardDesc: "Best for comprehensive corporate websites requiring blog functionality, advanced SEO, and multi-language support.",
      standardFeatures: [
        "Approx. 5 to 10 pages",
        "Blog / News Engine",
        "SNS Integration",
        "Advanced On-page SEO",
        "Multilingual Switch (EN/JP/TH)",
      ],
      maintenanceTitle: "Maintenance Plan",
      maintenancePrice: "1,000 THB",
      maintenancePeriod: " / month ~",
      maintenanceDesc: "Full outsourcing of website updates, security audits, backups, and emergency fixes for peace of mind.",
      maintenanceFeatures: ["Automatic Backups", "Security Patches", "Minor edits (text/images, up to 3/mo)", "Domain & DNS Support"],
      ctaContact: "Get Started with This Plan",
      ctaMore: "Compare Detailed Features",
      tableTitle: "Plan Comparison",
      tableFeatures: "Features & Services",
      tableStarter: "Starter",
      tableStandard: "Standard",
      faqTitle: "Frequently Asked Questions",
      faqs: [
        { q: "Can I make a request from outside Thailand (e.g., Japan)?", a: "Yes, absolutely! We utilize Zoom, LINE, and email to handle everything online from initial listening to final launch." },
        { q: "How is the translation handled for multilingual sites?", a: "You can supply the translated copy, or we can arrange professional translation services for English, Japanese, and Thai (additional fee applies)." },
        { q: "Is the monthly maintenance plan mandatory?", a: "No, it is optional. If you prefer to manage backups and domain renewals yourself, there are no monthly fees. However, we highly recommend it for security." },
      ],
    },
    works: {
      title: "Our Works",
      subtitle: "Explore some of the websites and systems we have delivered",
      preparing: "Portfolio Under Preparation",
      preparingDesc: "We are currently preparing case studies showing industries, business problems, and actual results. They will be published here shortly. If you need immediate reference works, please contact us directly.",
      ctaHome: "Back to Home",
    },
    blog: {
      title: "Knowledge Base & Blog",
      subtitle: "Articles on web design, SEO strategies, AI tools, and doing business in Thailand",
      categories: ["All", "Web Design", "SEO", "AI Tools", "Business in Thailand"],
      readMore: "Read Article",
      recentTitle: "Latest Posts",
      posts: [
        {
          id: "post-1",
          title: "3 Essential Website Rules for Foreign Companies Entering Thailand",
          excerpt: "Internet speeds, local behaviors, and channels differ. Learn what your website needs to succeed in the Thai digital landscape.",
          date: "2026.06.15",
          category: "Business in Thailand",
          content: "To gain traction and establish credibility when entering the Thai market, a localized corporate website is critical. Simply translating a Japanese or Western site line-for-line is not enough.\n\n**1. High-Performance Multilingual Switch**\nWhile English is widely spoken in Bangkok business circles, Thai is crucial for local engagement. Seamless navigation between English, Japanese, and Thai builds trust.\n\n**2. Mobile-First Optimization**\nOver 85% of Thai users access the internet exclusively via smartphones. Fast display speeds under standard 4G connections are highly correlated with lower bounce rates.\n\n**3. Direct LINE & Facebook Links**\nUnlike other countries where email is the primary contact channel, Thai clients expect immediate chat response. Integrating links to Facebook Messenger and LINE Official Account directly on the homepage is the single best way to double your conversion rate."
        },
        {
          id: "post-2",
          title: "Building Blazing-Fast Sites with Next.js 15 and Tailwind CSS v4",
          excerpt: "How to combine the latest frontend tools to score 90+ on Google Lighthouse and ensure a perfect user experience.",
          date: "2026.06.10",
          category: "Web Design",
          content: "Website speed is no longer just a luxury—it is a Core Web Vital that affects your Google search ranking and client conversion rates.\n\n**Why Next.js 15 App Router?**\nNext.js 15 uses Server Components (RSC) by default. This significantly reduces the size of the JavaScript bundle sent to the user's browser, leading to near-instant page transitions.\n\n**Tailwind CSS v4's Compiler Optimization**\nTailwind's new v4 compiler runs faster and outputs smaller CSS stylesheets by stripping out unused styles, optimizing page loads on slower networks.\n\n**Next Image Component**\nBy replacing standard `img` tags with `next/image`, pictures are automatically compressed into modern WebP format and scaled dynamically, maintaining excellent visuals without slowing down loading speeds."
        },
        {
          id: "post-3",
          title: "Practical AI & ChatGPT Workflows for Small Businesses",
          excerpt: "Discover actionable ways to leverage AI tools to automate daily administrative tasks, write copy, and analyze spreadsheets.",
          date: "2026.06.01",
          category: "AI Tools",
          content: "Artificial Intelligence allows small agencies and sole proprietors to operate at the efficiency of much larger organizations.\n\n**1. Multilingual Email Drafting**\nSimply outline your points in your native tongue, and ask ChatGPT to construct a professional business email in Thai or English with appropriate local honorifics.\n\n**2. Content & SEO Outlining**\nUse AI to suggest article topics, conduct keyword mappings, and outline blog structures to speed up your SEO content marketing efforts.\n\n**3. Basic Sales Analytics**\nUpload a CSV of your monthly transactions and ask AI to identify patterns, highlight top-performing services, and draft summary bullet points for client reports."
        }
      ]
    },
    company: {
      title: "Company Info",
      subtitle: "Premium Web Solutions Backed by Integrity and Partnership",
      operatorLabel: "Operator",
      operatorValue: "Web&System Solution Thailand (Sole Proprietorship)",
      businessLabel: "Our Business",
      businessValue: "Web Design, Landing Page (LP) Creation, Multilingual Development, Customized Web Systems, SEO Auditing, Website Maintenance & Hosting Support",
      addressLabel: "Location",
      addressValue: "Bangkok, Thailand (Supporting clients globally)",
      contactLabel: "Contact",
      contactValue: "info@websystem-th.com / LINE: @websystem-th",
      missionTitle: "Our Mission",
      missionDesc: "Our philosophy is simple: 'High-quality Web solutions at affordable prices.'\n\nA website is a living asset, not a one-off brochure. We combine cutting-edge technology (Next.js, Tailwind CSS) with native multilingual support to give businesses a modern, premium online presence that doesn't break the bank. Operating as a streamlined sole proprietorship lets us offer highly responsive service and unmatched flexibility.",
      securityTitle: "Security & Compliance Standards",
      securityDesc: "Every site and system we build undergoes standard security testing. We implement protection against SQL Injection, Cross-Site Scripting (XSS), and Cross-Site Request Forgery (CSRF). All communication is encrypted via SSL, contact forms are secured with spam filters, and data is backed up regularly, ensuring your business assets remain safe.",
    },
    contact: {
      title: "Contact Us",
      subtitle: "Have a project in mind? Contact us for a free quote or virtual consultation.",
      name: "Full Name",
      company: "Company Name (Optional)",
      email: "Email Address",
      tel: "Phone Number",
      service: "Desired Service",
      servicePlaceholder: "Select a service",
      serviceWeb: "Website Production",
      serviceSystem: "System Development",
      serviceSeo: "SEO Optimization",
      serviceMaintenance: "Maintenance & Others",
      budget: "Estimated Budget",
      budgetPlaceholder: "Select a budget range",
      budgetStarter: "Up to 10,000 THB",
      budgetStandard: "10,000 ~ 30,000 THB",
      budgetCustom: "30,000 THB + (Tailored Quote)",
      content: "Message / Inquiry Details",
      submit: "Send Message",
      sending: "Sending...",
      reqName: "Please enter your name.",
      reqEmail: "Please enter your email.",
      invalidEmail: "Please enter a valid email address.",
      reqTel: "Please enter your phone number.",
      reqService: "Please select a service.",
      reqBudget: "Please select a budget range.",
      reqContent: "Please enter your message details.",
      successTitle: "Inquiry Sent Successfully",
      successDesc: "Thank you for reaching out! We have sent a confirmation email to your address. A representative will review your message and reply within 24 hours.",
      close: "Close",
      securityNotice: "This form is SSL-encrypted and protected against XSS and CSRF vulnerabilities.",
      formError: "An error occurred while sending. Please try again in a few moments.",
    },
    support: {
      badge: "Supporting Small Businesses",
      title: "Empowering Local Businesses & Startups to Stand Out",
      description: "Whether you are a freelancer, a local shop owner, or an ambitious startup, we are here to champion your journey. We deliver premium, SEO-optimized, and highly secure web solutions tailored to small budgets, ensuring your business successfully reaches a global audience.",
      problemsTitle: "Are You Facing These Digital Challenges?",
      problemsSubtitle: "Common roadblocks for growing businesses—and how we solve them",
      items: [
        {
          problem: "High development fees make starting a website or custom system feel out of reach.",
          solutionTitle: "Low Initial Costs & High Cost-Performance",
          solutionDesc: "With our Starter Plan (starting at just 4,900 THB), we eliminate excessive design fees and build processes, passing the savings on to you without compromising on look or feel."
        },
        {
          problem: "The website is online, but it doesn't rank on Google and has zero visitors.",
          solutionTitle: "Standard On-Page SEO & Lightning-Fast Speeds",
          solutionDesc: "We build every site with clean, modern code optimized for Google Lighthouse scores. Fast load times and proper keyword indexing mean higher organic search traffic."
        },
        {
          problem: "Need to handle clients in English, Japanese, and Thai, but translations and local social media setups are too complex.",
          solutionTitle: "Seamless Multilingual Switches & Local Chat Integrations",
          solutionDesc: "Easily switch between Japanese, English, and Thai. We integrate direct chat buttons (LINE & Facebook Messenger) to match local consumer habits in Southeast Asia."
        },
        {
          problem: "Worried about hacker attacks, data loss, or not knowing how to update text later.",
          solutionTitle: "Standard Security Protection & Peace-of-Mind Maintenance",
          solutionDesc: "Enjoy built-in protection against security vulnerabilities (SQL, XSS), regular cloud backups, and on-demand text/image updates from our dedicated support team."
        }
      ]
    },
    footer: {
      desc: "Delivering high-quality, high-performance web solutions at an affordable price, connecting businesses in Japan, Thailand, and worldwide.",
      rights: "© 2026 Web&System Solution Thailand. All rights reserved.",
      sns: "Follow Us",
    },
  },
  th: {
    nav: {
      home: "หน้าแรก",
      services: "บริการ",
      pricing: "ราคา",
      works: "ผลงาน",
      blog: "บล็อก",
      company: "เกี่ยวกับเรา",
      contact: "ติดต่อเรา",
    },
    hero: {
      badge: "Japan & Thailand Premium Web Agency",
      title: "นำธุรกิจของคุณสู่ระดับโลก",
      subtitle: "บริการทำเว็บไซต์และพัฒนาระบบคุณภาพสูง รองรับ SEO ความปลอดภัย และระบบหลายภาษา ในราคาที่ทุกคนเข้าถึงได้",
      ctaFree: "ปรึกษาฟรี",
      ctaLine: "คุยผ่าน LINE",
      ctaContact: "ติดต่อเรา",
    },
    services: {
      title: "บริการของเรา",
      subtitle: "โซลูชันเว็บที่จะช่วยเร่งการเติบโตให้กับธุรกิจของคุณ",
      web: "รับทำเว็บไซต์",
      webDesc: "สร้างเว็บไซต์องค์กร แลนดิ้งเพจ (LP) และเว็บพอร์ทัลหลายภาษาที่มุ่งเน้นยอดขาย ดูแลครบวงจรตั้งแต่การออกแบบจนเปิดใช้งานจริง",
      system: "พัฒนาระบบเว็บ",
      systemDesc: "พัฒนาระบบจัดการภายใน (CRM, ระบบเสนอราคา, จัดการสต็อกสินค้า, RFQ) ที่ออกแบบมาเพื่อเพิ่มประสิทธิภาพให้กับธุรกิจของคุณ",
      seo: "ทำ SEO และความเร็ว",
      seoDesc: "เพิ่มอันดับการค้นหาบน Google ด้วยการวิเคราะห์คีย์เวิร์ด การปรับโครงสร้างโค้ด และเพิ่มความเร็วในการโหลดหน้าเว็บ",
      maintenance: "ดูแลรักษาเว็บไซต์",
      maintenanceDesc: "รับประกันความปลอดภัยของเว็บไซต์ด้วยการสำรองข้อมูล การอัปเดตระบบ ความปลอดภัย และความช่วยเหลือเมื่อเกิดปัญหา",
      ctaDetail: "ดูรายละเอียด",
      webSub: ["เว็บไซต์บริษัท/องค์กร", "แลนดิ้งเพจ (LP)", "เว็บไซต์แฟ้มสะสมผลงาน", "เว็บไซต์หลายภาษา (ไทย, อังกฤษ, ญี่ปุ่น)"],
      systemSub: ["ระบบจัดการข้อมูลลูกค้า (CRM)", "ระบบออกใบเสนอราคา", "ระบบจัดการใบขอราคา (RFQ)", "ระบบจัดการสต็อกและคำสั่งซื้อ"],
      seoSub: ["วิจัยและวางแผนคีย์เวิร์ด", "เพิ่มความเร็วในการโหลดหน้าเว็บ", "ปรับปรุงโครงสร้าง On-page SEO", "ลงทะเบียน Google Search Console"],
      maintenanceSub: ["ระบบเฝ้าระวังความปลอดภัย 24 ชม.", "สำรองข้อมูลอัตโนมัติรายสัปดาห์", "แก้ไขข้อมูลและรูปภาพ", "ดูแลโดเมนและใบรับรอง SSL"],
    },
    whyUs: {
      title: "ทำไมต้องเลือกเรา",
      subtitle: "เราผสมผสานเทคโนโลยีที่ดีที่สุดเข้ากับความซื่อสัตย์และการใส่ใจในธุรกิจของคุณ",
      reason1Title: "เริ่มต้นในราคาประหยัด",
      reason1Desc: "เราลดขั้นตอนการพัฒนาที่ไม่จำเป็น เพื่อมอบเว็บไซต์คุณภาพสูงในราคาที่เหมาะสมสำหรับผู้ประกอบการรายย่อยและธุรกิจขนาดเล็ก",
      reason2Title: "รองรับ SEO เป็นมาตรฐาน",
      reason2Desc: "ทุกเว็บไซต์ที่เราสร้างเขียนด้วยโครงสร้างโค้ดที่ถูกต้อง รองรับการโหลดที่รวดเร็ว และการตั้งค่า metadata เพื่อเพิ่มคะแนน Google Lighthouse",
      reason3Title: "ระบบความปลอดภัยมาตรฐาน",
      reason3Desc: "ปกป้องเว็บไซต์จากการโจมตีด้วยการเข้ารหัส SSL ความปลอดภัย XSS/CSRF และระบบป้องกันสแปมที่ฟอร์มติดต่อ (reCAPTCHA)",
      reason4Title: "รองรับระบบหลายภาษา (ไทย-อังกฤษ-ญี่ปุ่น)",
      reason4Desc: "เหมาะอย่างยิ่งสำหรับบริษัทญี่ปุ่นที่ต้องการขยายตลาดในไทย หรือธุรกิจไทยที่ต้องการทำตลาดต่างประเทศด้วยระบบสลับภาษาที่ลื่นไหล",
    },
    flow: {
      title: "ขั้นตอนการทำงาน",
      subtitle: "ขั้นตอนการทำงานที่เป็นระบบตั้งแต่การพูดคุยความต้องการไปจนถึงการดูแลหลังเปิดใช้งาน",
      steps: [
        { title: "ขั้นตอนที่ 1. พูดคุยความต้องการ", desc: "รับฟังเป้าหมายทางธุรกิจ กลุ่มเป้าหมาย และปัญหาที่คุณต้องการแก้ไขอย่างละเอียด" },
        { title: "ขั้นตอนที่ 2. เสนอราคาและแผนงาน", desc: "นำเสนอโครงสร้างเว็บไซต์ที่เหมาะสม พร้อมใบเสนอราคาที่ชัดเจนและไม่มีค่าใช้จ่ายแอบแฝง" },
        { title: "ขั้นตอนที่ 3. ออกแบบเว็บไซต์", desc: "ออกแบบหน้าเว็บสไตล์มินิมอล หรูหรา เรียบง่ายในแบบ Apple และปรับปรุงร่วมกันจนพอใจ" },
        { title: "ขั้นตอนที่ 4. เขียนโค้ดและพัฒนาระบบ", desc: "เขียนโค้ดด้วย Next.js และ TypeScript ซึ่งเป็นเทคโนโลยีล่าสุด เพื่อความรวดเร็วและปลอดภัยสูงสุด" },
        { title: "ขั้นตอนที่ 5. ทดสอบการทำงาน", desc: "ตรวจสอบความถูกต้องของระบบ การแสดงผลบนมือถือ และเบราว์เซอร์หลักทั้งหมด" },
        { title: "ขั้นตอนที่ 6. เปิดใช้งานและส่งมอบ", desc: "ตั้งค่าโดเมน/โฮสติ้ง เปิดใช้งานเว็บไซต์จริง และส่งมอบสิทธิ์การเข้าถึงทั้งหมด" },
        { title: "ขั้นตอนที่ 7. ดูแลรักษาหลังเปิดใช้งาน", desc: "สำรองข้อมูล อัปเดตความปลอดภัย และดูแลช่วยเหลือด้านเทคนิคอย่างต่อเนื่อง" },
      ],
    },
    pricing: {
      title: "แผนราคาบริการ",
      subtitle: "ราคาที่โปร่งใสและคุ้มค่า และยังสามารถปรับแต่งตามงบประมาณของท่านได้อีกด้วย",
      starterTitle: "แผนเริ่มต้น (Starter)",
      starterPrice: "4,900 บาท",
      starterPeriod: " ขึ้นไป",
      starterDesc: "เหมาะสำหรับแลนดิ้งเพจ เว็บไซต์แนะนำตัว หรือธุรกิจที่เพิ่งเริ่มต้นที่ต้องการเปิดตัวออนไลน์อย่างรวดเร็วและประหยัด",
      starterFeatures: ["หน้าเว็บสูงสุด 3 หน้า", "ฟอร์มติดต่อสอบถามมาตรฐาน", "ใบรับรอง SSL (HTTPS)", "การแสดงผลรองรับมือถือ 100%", "การตั้งค่า SEO เบื้องต้น"],
      standardTitle: "แผนมาตรฐาน (Standard)",
      standardPrice: "14,900 บาท",
      standardPeriod: " ขึ้นไป",
      standardDesc: "เหมาะสำหรับเว็บไซต์บริษัทแบบเป็นทางการ ที่ต้องการระบบบล็อกอัปเดตบทความ การทำ SEO ระดับสูง และระบบหลายภาษา",
      standardFeatures: [
        "จำนวนหน้าประมาณ 5 ถึง 10 หน้า",
        "ระบบบล็อก / อัปเดตข่าวสาร",
        "เชื่อมต่อช่องทางโซเชียลมีเดีย",
        "การจัดโครงสร้าง SEO ระดับสูง",
        "ระบบสลับภาษา (ไทย / อังกฤษ / ญี่ปุ่น)",
      ],
      maintenanceTitle: "แผนดูแลรายเดือน (Maintenance)",
      maintenancePrice: "1,000 บาท",
      maintenancePeriod: " / เดือน ขึ้นไป",
      maintenanceDesc: "บริการดูแลรักษาเว็บไซต์ สำรองข้อมูล เฝ้าระวังความปลอดภัย และการช่วยเหลือแก้ไขหน้าเว็บด่วน เพื่อความสบายใจในการใช้งาน",
      maintenanceFeatures: ["สำรองข้อมูลอัตโนมัติ", "อัปเดตความปลอดภัยระบบ", "แก้ไขข้อมูล/รูปภาพทั่วไป (สูงสุด 3 ครั้งต่อเดือน)", "ดูแลระบบโดเมนและ DNS"],
      ctaContact: "สนใจปรึกษาแผนนี้",
      ctaMore: "ดูตารางเปรียบเทียบฟังก์ชัน",
      tableTitle: "เปรียบเทียบฟังก์ชันแต่ละแผน",
      tableFeatures: "ฟังก์ชัน / บริการ",
      tableStarter: "แผนเริ่มต้น",
      tableStandard: "แผนมาตรฐาน",
      faqTitle: "คำถามที่พบบ่อย",
      faqs: [
        { q: "สามารถจ้างงานจากนอกประเทศไทย (เช่น ญี่ปุ่น) ได้หรือไม่?", a: "ได้แน่นอนครับ เราใช้ Zoom, LINE และอีเมลในการประชุมงาน ตกลงความต้องการ ไปจนถึงการส่งมอบงานออนไลน์ทั้งหมด" },
        { q: "การแปลเนื้อหาสำหรับเว็บหลายภาษาจัดการอย่างไร?", a: "ลูกค้าสามารถเตรียมข้อมูลแปลมาให้เราได้ หรือจะใช้บริการจัดหาผู้แปลภาษามืออาชีพ (ภาษาไทย, อังกฤษ, ญี่ปุ่น) ของเราก็ได้เช่นกัน (มีค่าบริการเพิ่มเติม)" },
        { q: "จำเป็นต้องสมัครบริการดูแลรายเดือน (Maintenance) หรือไม่?", a: "ไม่บังคับครับ ลูกค้าสามารถดูแลระบบเซิร์ฟเวอร์ โดเมน และการสำรองข้อมูลเองได้ตามต้องการ แต่แนะนำให้มีเพื่อความปลอดภัยและการอัปเดตระบบที่ราบรื่น" },
      ],
    },
    works: {
      title: "ผลงานของเรา",
      subtitle: "ผลงานบางส่วนของเว็บไซต์และระบบที่เราได้พัฒนาและส่งมอบแล้ว",
      preparing: "กำลังจัดเตรียมข้อมูลผลงาน",
      preparingDesc: "ขณะนี้เรากำลังรวบรวมกรณีศึกษาของลูกค้า (รายละเอียดประเภทธุรกิจ, ปัญหาที่พบ, และผลลัพธ์ที่ช่วยแก้ไข) และจะนำมาแสดงที่หน้านี้เร็วๆ นี้ หากต้องการข้อมูลผลงานด่วนเพื่อประกอบการตัดสินใจ สามารถติดต่อทีมงานได้โดยตรง",
      ctaHome: "กลับหน้าแรก",
    },
    blog: {
      title: "บล็อกและข้อมูลน่ารู้",
      subtitle: "บทความแบ่งปันความรู้เกี่ยวกับการทำเว็บ, การตลาด SEO, เครื่องมือ AI และการทำธุรกิจในประเทศไทย",
      categories: ["ทั้งหมด", "ทำเว็บไซต์", "SEO", "เครื่องมือ AI", "ธุรกิจในประเทศไทย"],
      readMore: "อ่านต่อ",
      recentTitle: "บทความล่าสุด",
      posts: [
        {
          id: "post-1",
          title: "3 จุดสำคัญที่บริษัทต่างชาติห้ามพลาดในการทำเว็บไซต์เมื่อบุกตลาดไทย",
          excerpt: "พฤติกรรมการค้นหาและความเร็วอินเทอร์เน็ตในไทยแตกต่างจากญี่ปุ่นหรือตะวันตก มาเรียนรู้วิธีการทำเว็บให้ได้ลูกค้าในไทยกัน",
          date: "2026.06.15",
          category: "ธุรกิจในประเทศไทย",
          content: "การเริ่มต้นธุรกิจในตลาดไทย สิ่งแรกที่สำคัญในการสร้างความน่าเชื่อถือคือเว็บไซต์บริษัท แต่การยกเอาเว็บญี่ปุ่นหรือเว็บต่างประเทศมาแปลตรงตัวมักจะใช้ไม่ได้ผล\n\n**1. ระบบสลับภาษาที่มีประสิทธิภาพ**\nภาษาอังกฤษถูกใช้อย่างแพร่หลายในการติดต่อธุรกิจในไทย แต่ภาษาไทยก็จำเป็นสำหรับลูกค้าในประเทศ ระบบสลับภาษา ไทย อังกฤษ และญี่ปุ่นจึงช่วยเสริมความน่าเชื่อถือได้เป็นอย่างดี\n\n**2. การแสดงผลบนมือถือและการโหลดที่รวดเร็ว**\nผู้ใช้งานอินเทอร์เน็ตในไทยกว่า 85% เข้าเว็บผ่านสมาร์ทโฟน การปรับแต่งหน้าเว็บให้โหลดเร็วภายใต้เครือข่าย 4G ทั่วไป จะช่วยลดอัตราการกดปิดหน้าเว็บลงได้อย่างมาก\n\n**3. เชื่อมต่อช่องทางแชท (LINE & Facebook)**\nลูกค้าไทยนิยมคุยแชททันทีมากกว่าการส่งอีเมล การวางลิงก์ LINE Official Account หรือปุ่มแชท Facebook Messenger บนหน้าแรกจะช่วยเพิ่มจำนวนการติดต่อสอบถามได้อย่างชัดเจน"
        },
        {
          id: "post-2",
          title: "สร้างเว็บความเร็วสูงด้วย Next.js 15 และ Tailwind CSS v4",
          excerpt: "แนะนำวิธีผสมผสานเครื่องมือยอดนิยมเพื่อคว้าคะแนน 90+ บน Google Lighthouse และยกระดับประสบการณ์การใช้งานเว็บที่ลื่นไหลที่สุด",
          date: "2026.06.10",
          category: "ทำเว็บไซต์",
          content: "ความเร็วของเว็บไซต์มีความสำคัญอย่างยิ่งสำหรับประสบการณ์ผู้ใช้ (UX) และยังเป็นปัจจัยสำคัญใน Core Web Vitals สำหรับการจัดอันดับ SEO ของ Google อีกด้วย\n\n**ทำไมต้อง Next.js 15 App Router?**\nNext.js 15 ใช้ระบบ Server Components (RSC) เป็นค่าเริ่มต้น ซึ่งจะลดปริมาณไฟล์ JavaScript ที่ต้องส่งไปยังหน้าต่างเบราว์เซอร์ของผู้ใช้ ทำให้เปิดหน้าเว็บได้แทบจะทันที\n\n**ระบบคอมไพเลอร์ใหม่ของ Tailwind CSS v4**\nTailwind v4 ได้รับการพัฒนาให้มีคอมไพเลอร์ที่เร็วขึ้นและตัดสไตล์ที่ไม่ได้ใช้งานออกจากไฟล์ CSS ได้ละเอียดยิ่งขึ้น ทำให้ขนาดไฟล์ขนาดเล็กลง โหลดหน้าเว็บได้เร็วแม้ในเครือข่ายที่ช้า\n\n**การใช้ Component Image ของ Next.js**\nการใช้ `next/image` ช่วยย่อและบีบอัดภาพเป็นรูปแบบ WebP อัตโนมัติ พร้อมทั้งปรับขนาดรูปตามอุปกรณ์ ทำให้ภาพคมชัดแต่ใช้ทรัพยากรน้อยลงอย่างมาก"
        },
        {
          id: "post-3",
          title: "แนวทางการใช้ประโยชน์จาก AI และ ChatGPT สำหรับธุรกิจขนาดย่อม",
          excerpt: "เรียนรู้วิธีการนำเครื่องมือ AI มาใช้ในชีวิตประจำวันเพื่อช่วยทำงานเอกสาร เขียนบทความ และวิเคราะห์ข้อมูลในธุรกิจคุณได้ทันที",
          date: "2026.06.01",
          category: "เครื่องมือ AI",
          content: "ปัญญาประดิษฐ์ (AI) ช่วยให้ผู้ประกอบการรายย่อยสามารถทำงานได้อย่างมีประสิทธิภาพและรวดเร็วเทียบเท่ากับองค์กรขนาดใหญ่\n\n**1. ร่างจดหมายหลายภาษา**\nเพียงบอกสิ่งที่คุณต้องการเป็นภาษาแม่ของคุณ แล้วให้ ChatGPT ช่วยเรียบเรียงเป็นอีเมลธุรกิจภาษาอังกฤษหรือภาษาไทยที่ถูกต้องและสุภาพตามธรรมเนียมการสื่อสาร\n\n**2. วางโครงร่างบทความและคิดไอเดีย Content**\nใช้ AI ในการช่วยแนะนำหัวข้อบทความ วางแผนคำค้นหา (Keywords mapping) และร่างโครงสร้างบทความเพื่อช่วยให้คุณเขียนบล็อกทำ SEO ได้เร็วขึ้นกว่าเดิม 2 เท่า\n\n**3. วิเคราะห์ยอดขายง่ายๆ**\nอัปโหลดไฟล์ข้อมูลยอดขายหรือข้อมูลการสอบถามในรูปแบบ CSV แล้วสั่งให้ AI ช่วยวิเคราะห์แนวโน้ม สรุปจุดแข็งหรือบริการยอดนิยม เพื่อนำไปเขียนรายงานผลงานประกอบการตัดสินใจ"
        }
      ]
    },
    company: {
      title: "ข้อมูลผู้ประกอบการ",
      subtitle: "โซลูชันเว็บคุณภาพสูง พร้อมการทำงานที่เป็นพันธมิตรที่ซื่อสัตย์",
      operatorLabel: "ชื่อผู้ประกอบการ",
      operatorValue: "Web&System Solution Thailand (ทะเบียนบุคคลธรรมดา)",
      businessLabel: "ประเภทธุรกิจ",
      businessValue: "รับทำเว็บไซต์บริษัท, ออกแบบ Landing Page (LP), พัฒนาเว็บไซต์ระบบหลายภาษา, พัฒนาซอฟต์แวร์ระบบงานภายใน, ปรับปรุงประสิทธิภาพ SEO, บริการดูแลและบำรุงรักษาเว็บไซต์รายเดือน",
      addressLabel: "ที่ตั้ง",
      addressValue: "กรุงเทพฯ ประเทศไทย (รองรับบริการสำหรับลูกค้าชาวไทยและต่างชาติ)",
      contactLabel: "ช่องทางการติดต่อ",
      contactValue: "info@websystem-th.com / LINE ID: @websystem-th",
      missionTitle: "ภารกิจของเรา",
      missionDesc: "ปรัชญาการทำงานของเราคือ 'บริการทำเว็บและซอฟต์แวร์คุณภาพดี ในราคาที่ทุกคนเข้าถึงได้'\n\nเว็บไซต์ไม่ใช่แค่โบรชัวร์ออนไลน์ที่ทำครั้งเดียวแล้วจบ แต่เป็นสินทรัพย์ดิจิทัลที่เติบโตไปพร้อมกับธุรกิจคุณ เรานำเทคโนโลยีล่าสุด (Next.js, Tailwind CSS) มาใช้ร่วมกับการแปลภาษาที่ถูกต้องเพื่อช่วยให้แบรนด์ของคุณหรูหรา น่าเชื่อถือ และทันสมัย การทำงานในรูปแบบผู้พัฒนาอิสระที่คล่องตัวช่วยให้เราสามารถส่งมอบงานที่ตรงความต้องการและยืดหยุ่นได้ดีกว่า",
      securityTitle: "มาตรฐานความปลอดภัยและความน่าเชื่อถือ",
      securityDesc: "ทุกโครงการพัฒนาของเราติดตั้งการป้องกันช่องโหว่ความปลอดภัยหลักเป็นมาตรฐาน (เช่น SQL Injection, Cross-Site Scripting - XSS, และ Cross-Site Request Forgery - CSRF) มีการเข้ารหัสเว็บไซต์ด้วย SSL ติดตั้งระบบป้องกันสแปมที่ฟอร์มติดต่อ (reCAPTCHA) และระบบสำรองข้อมูล เพื่อรักษาความปลอดภัยให้กับข้อมูลและธุรกิจของคุณ",
    },
    contact: {
      title: "ติดต่อเรา",
      subtitle: "หากมีข้อสงสัย ต้องการใบเสนอราคา หรือสอบถามบริการปรึกษาฟรี สามารถกรอกข้อมูลด้านล่างได้เลยครับ",
      name: "ชื่อ-นามสกุล",
      company: "ชื่อบริษัท (ถ้ามี)",
      email: "อีเมลติดต่อ",
      tel: "เบอร์โทรศัพท์",
      service: "บริการที่สนใจ",
      servicePlaceholder: "กรุณาเลือกบริการ",
      serviceWeb: "รับทำเว็บไซต์",
      serviceSystem: "พัฒนาระบบเว็บ",
      serviceSeo: "ทำ SEO และความเร็ว",
      serviceMaintenance: "ดูแลรักษาเว็บไซต์ / อื่นๆ",
      budget: "งบประมาณประมาณการ",
      budgetPlaceholder: "กรุณาเลือกช่วงงบประมาณ",
      budgetStarter: "ไม่เกิน 10,000 บาท",
      budgetStandard: "10,000 ถึง 30,000 บาท",
      budgetCustom: "30,000 บาท ขึ้นไป (ออกแบบเฉพาะตัว)",
      content: "รายละเอียดข้อความ / สิ่งที่ต้องการสอบถาม",
      submit: "ส่งข้อความ",
      sending: "กำลังส่ง...",
      reqName: "กรุณากรอกชื่อของคุณ",
      reqEmail: "กรุณากรอกอีเมลของคุณ",
      invalidEmail: "กรุณากรอกรูปแบบอีเมลที่ถูกต้อง",
      reqTel: "กรุณากรอกเบอร์โทรศัพท์ของคุณ",
      reqService: "กรุณาเลือกบริการที่ต้องการ",
      reqBudget: "กรุณาเลือกงบประมาณของคุณ",
      reqContent: "กรุณากรอกรายละเอียดสิ่งที่ต้องการติดต่อ",
      successTitle: "ส่งข้อความติดต่อเรียบร้อยแล้ว",
      successDesc: "ขอขอบพระคุณอย่างยิ่งสำหรับการติดต่อทีมงานได้ส่งอีเมลตอบรับอัตโนมัติไปยังที่อยู่ของคุณแล้ว เจ้าหน้าที่ของเราจะตรวจสอบรายละเอียดและติดต่อกลับหาคุณภายใน 24 ชั่วโมง",
      close: "ปิด",
      securityNotice: "ฟอร์มนี้ได้รับการเข้ารหัสความปลอดภัย SSL พร้อมติดตั้งการป้องกันระบบ XSS และ CSRF เป็นมาตรฐาน",
      formError: "เกิดข้อผิดพลาดในการส่งข้อความ กรุณาเว้นระยะเวลาสักครู่แล้วลองใหม่อีกครั้ง",
    },
    support: {
      badge: "สนับสนุนธุรกิจขนาดย่อม",
      title: "เรามุ่งมั่นที่จะสนับสนุนก้าวแรกของธุรกิจคุณให้เติบโต",
      description: "ไม่ว่าคุณจะเป็นผู้ประกอบการอิสระ ร้านค้าในท้องถิ่น หรือสตาร์ทอัพที่เพิ่งเริ่มต้น เราพร้อมที่จะช่วยผลักดันคุณให้ก้าวไปข้างหน้า เราส่งมอบเว็บไซต์และระบบคุณภาพสูงที่ผ่านการปรับแต่ง SEO และมีความปลอดภัยระดับมาตรฐานสากล ในราคาที่ประหยัดและเข้าถึงได้ง่าย เพื่อช่วยให้คุณสามารถเข้าถึงลูกค้าทั่วโลกได้อย่างน่าเชื่อถือ",
      problemsTitle: "คุณกำลังเจอปัญหาเหล่านี้อยู่ใช่หรือไม่?",
      problemsSubtitle: "ปัญหาทางดิจิทัลยอดนิยมที่ผู้ประกอบการต้องเจอ และโซลูชันจากเรา",
      items: [
        {
          problem: "ค่าบริการทำเว็บไซต์หรือพัฒนาระบบสูงเกินไป จนไม่กล้าเริ่มต้น",
          solutionTitle: "แผนบริการเริ่มต้นในราคาประหยัด & คุ้มค่าที่สุด",
          solutionDesc: "เรามีแผนเริ่มต้น (Starter Plan) เพียง 4,900 บาทขึ้นไป โดยการตัดกระบวนการทำงานที่ซ้ำซ้อนออกไป ช่วยให้คุณได้เว็บไซต์ที่ดูหรูหรา น่าเชื่อถือ ในงบประมาณที่ควบคุมได้"
        },
        {
          problem: "มีเว็บไซต์แล้ว แต่ค้นหาบน Google ไม่เจอ และไม่มีลูกค้าเข้าชม",
          solutionTitle: "เขียนโค้ดรองรับ SEO เป็นมาตรฐาน & โหลดหน้าเว็บรวดเร็ว",
          solutionDesc: "เราพัฒนาเว็บไซต์ด้วยโครงสร้างโค้ดที่ถูกต้องและสะอาดตา เพื่อให้ติดอันดับการค้นหาบน Google ได้ง่ายขึ้น พร้อมระบบบีบอัดหน้าเว็บและภาพให้โหลดได้รวดเร็วทันใจ"
        },
        {
          problem: "ต้องการรองรับลูกค้าหลากหลายภาษา (ไทย-อังกฤษ-ญี่ปุ่น) และไม่รู้จะเชื่อมต่อช่องทางแชทอย่างไร",
          solutionTitle: "ระบบสลับหลายภาษาที่ลื่นไหล & เชื่อมต่อช่องทางแชทยอดนิยม",
          solutionDesc: "รองรับการทำเว็บสลับภาษา (ไทย อังกฤษ ญี่ปุ่น) อย่างเป็นธรรมชาติ พร้อมติดตั้งช่องทางการติดต่อด่วนอย่าง LINE และ Facebook Messenger ให้สอดคล้องกับพฤติกรรมของลูกค้าในท้องถิ่น"
        },
        {
          problem: "กังวลเรื่องการโดนแฮกข้อมูล เว็บไซต์ล่ม หรือขั้นตอนการแก้ไขข้อมูลในภายหลัง",
          solutionTitle: "ความปลอดภัยที่รัดกุมเป็นมาตรฐาน & แผนดูแลที่อุ่นใจ",
          solutionDesc: "ปกป้องเว็บไซต์ด้วย SSL, ระบบป้องกันการโจมตี (SQL injection, XSS) และระบบป้องกันสแปมที่ฟอร์มติดต่อ พร้อมแผนดูแลรายเดือนที่คอยสำรองข้อมูลและช่วยคุณแก้ไขเนื้อหาอย่างสม่ำเสมอ"
        }
      ]
    },
    footer: {
      desc: "ส่งมอบโซลูชันเว็บประสิทธิภาพสูงและรูปลักษณ์พรีเมียมในราคาที่เอื้อมถึง เชื่อมโยงและยกระดับธุรกิจในไทย ญี่ปุ่น และทั่วโลก",
      rights: "© 2026 Web&System Solution Thailand. สงวนลิขสิทธิ์ทั้งหมด.",
      sns: "โซเชียลมีเดียของเรา",
    },
  },
};
