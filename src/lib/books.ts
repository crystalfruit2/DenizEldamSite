// Book data. Each book is a plain object; pages map over this array so adding
// a new book is a one-object edit here — no page changes needed. Newest first.
// Titles stay in Turkish (the actual published titles); descriptions are
// bilingual so the same catalogue reads naturally in English or Turkish.

import type { Localized } from "./language-context";

export type Book = {
  slug: string;
  title: string;
  year: number;
  pages: number;
  isbn: string;
  publisher: string;
  cover: string; // path under /public
  coverAlt?: Localized<string>; // defaults to "<title> — cover"
  // Covers sit in a shared 2:3 frame so the shelf lines up. A cover with a
  // different ratio (the 5:7 children's book) is shown whole inside that
  // frame ("contain") instead of being cropped to fill it.
  coverFit?: "cover" | "contain";
  buyUrl: string;
  // Short classification line, e.g. "Illustrated children's book · Ages 7+".
  kind?: Localized<string>;
  illustrator?: string;
  description: Localized<string[]>; // one entry per paragraph
  // Where readers can flip through sample pages (the books page shows a
  // "Look Inside" button). Leave unset for books without a preview.
  lookInsideUrl?: string;
};

const MERAKLI_TILKI_PRODUCT =
  "https://www.meraklitilki.com/urun/alp-para-biriktiriyor-resimli-oyku-kitabi/";

export const books: Book[] = [
  {
    slug: "alp-para-biriktiriyor",
    title: "Alp Para Biriktiriyor",
    year: 2026,
    pages: 60,
    isbn: "978-625-98416-7-0",
    publisher: "Meraklı Tilki Kitaplığı",
    cover: "/covers/alp-para-biriktiriyor-cover.jpg",
    coverFit: "contain",
    coverAlt: {
      en: "Cover of Alp Para Biriktiriyor by Deniz Eldam, illustrated by Yusuf Tansu Özel",
      tr: "Deniz Eldam'ın yazdığı, Yusuf Tansu Özel'in resimlediği Alp Para Biriktiriyor'un kapağı",
    },
    buyUrl: MERAKLI_TILKI_PRODUCT,
    kind: {
      en: "Illustrated children's book · Ages 7+",
      tr: "Resimli çocuk kitabı · 7 yaş ve üzeri",
    },
    illustrator: "Yusuf Tansu Özel",
    description: {
      en: [
        "Brought to life by Deniz Eldam's lively, humorous writing and Yusuf Tansu Özel's distinctive illustrations, Alp Para Biriktiriyor introduces primary-school children to the foundations of financial literacy.",
        "Alp's mother has a chest where she keeps her most precious belongings. One day, she takes out a small piggy bank and tells him that it belonged to her own mother. Now the piggy bank belongs to Alp. His greatest wish is to buy something with money of his own, so he patiently begins to save. Sometimes spending is very tempting, and sometimes waiting is very difficult. Luckily, his curious companion, Lokum the cat, is by his side. Together, they discover that money is not only something to save. It can also grow through sharing.",
        "Alp Para Biriktiriyor is a warm story about patience, effort, sharing, and imagination. Drawing on everyday life, it shows children how small steps can lead to great happiness.",
        "The final pages include activities children will enjoy, as well as a puzzle.",
      ],
      // Turkish text adapted from the publisher's blurb; the first sentence is
      // reworded out of the publisher's first-person voice to mirror the English.
      tr: [
        "Deniz Eldam'ın akıcı, esprili kalemi ve Yusuf Tansu Özel'in özgün fırçasıyla canlanan Alp Para Biriktiriyor, ilkokul çağı çocuklarında finansal okuryazarlığın temelini atıyor.",
        "Alp'in annesinin bir sandığı var. En değerli eşyalarını burada saklıyor. Bir gün bu sandıktan küçük bir kumbara çıkarıyor ve bunun ona kendi annesinden kaldığını söylüyor. Kumbara artık Alp'in. En büyük isteği kendi parasıyla bir şey almak. Bunun için sabırla biriktirmeye koyuluyor. Bazen harcamak çok cazip, bazen de beklemek çok zor. Neyse ki yanında meraklı dostu kedisi Lokum var. Birlikte öğreniyorlar ki para yalnızca biriktirmekten ibaret değil; paylaşınca da çoğalıyor.",
        "Alp Para Biriktiriyor, çocuklara sabır, emek, paylaşma ve hayal kurma üzerine sıcak bir hikâye anlatıyor. Günlük yaşamdan yola çıkarak küçük adımların büyük mutluluklar getirebileceğini gösteriyor.",
        "Kitabın son sayfalarında çocukların severek yapacağı çalışma sayfaları ve bir de bulmaca bulunuyor.",
      ],
    },
    // The publisher's page-flip preview is a WordPress widget rendered inside
    // their own page (no embed URL is offered), so the books page links out
    // with a "Look Inside" button instead of embedding anything.
    lookInsideUrl: MERAKLI_TILKI_PRODUCT,
  },
  {
    slug: "gozlerin-karanliga-alisinca",
    title: "Gözlerin Karanlığa Alışınca",
    year: 2025,
    pages: 144,
    isbn: "978-625-6469-37-2",
    publisher: "Notos Kitap",
    cover: "/covers/gozlerin-karanliga-alisinca.avif",
    coverAlt: {
      en: "Cover of Gözlerin Karanlığa Alışınca by Deniz Eldam",
      tr: "Deniz Eldam'ın Gözlerin Karanlığa Alışınca kitabının kapağı",
    },
    buyUrl: "https://notoskitap.com/kitap/deniz-eldam-gozlerin-karanliga-alisinca/",
    description: {
      // NOTE: partial blurb — get the full Notos description text and complete this.
      tr: [
        "Gözleriniz karanlığa alışınca orada neler göreceğinizi bilemezsiniz. Deniz Eldam'ın bilinmeyenin perdesini araladığı Gözlerin Karanlığa Alışınca'da karanlığa adım atan karakterlerle karşılaşıyoruz.",
      ],
      en: [
        "You never know what you'll see once your eyes adjust to the dark. In Gözlerin Karanlığa Alışınca, Deniz Eldam draws back the curtain on the unknown, introducing us to characters who step into the darkness.",
      ],
    },
  },
  {
    slug: "bunu-kimseye-anlatma",
    title: "Bunu Kimseye Anlatma",
    year: 2022,
    pages: 132,
    isbn: "978-605-7643-84-1",
    publisher: "Notos Kitap",
    cover: "/covers/bunu-kimseye-anlatma.webp",
    coverAlt: {
      en: "Cover of Bunu Kimseye Anlatma by Deniz Eldam",
      tr: "Deniz Eldam'ın Bunu Kimseye Anlatma kitabının kapağı",
    },
    buyUrl: "https://notoskitap.com/kitap/deniz-eldam-bunu-kimseye-anlatma/",
    description: {
      tr: [
        "Farklı kesimlerden kadınların türlü hallerini anlatan on beş öykü. Çocuğunu kaybetmiş annenin acısı, kanserin pençesinde yaşam mücadelesi veren kardeşin çaresizliği, erken menopoza girmiş kadının bocaladığı anlar, şehir yaşamı içinde köşeye sıkışmış kadınların saf iyilik ve saf kötülük arasındaki gelgitleri. Deniz Eldam Bunu Kimseye Anlatma'da öfkeli, protest kadınların var olma çabalarına odaklanıyor; yıkıcı tutkulara, kadın erkek ilişkilerine, aile kurumuna yönelen, sonunda gene de umuda yer açan etkileyici bir sorgulama.",
      ],
      en: [
        "Fifteen stories about women from all walks of life, in all their many states. The grief of a mother who has lost her child, the desperation of a sister fighting cancer for her life, the disorientation of a woman entering early menopause, the tidal pull between pure kindness and pure cruelty among women boxed in by city life. In Bunu Kimseye Anlatma, Deniz Eldam focuses on the struggle of angry, defiant women simply to exist — a compelling interrogation of destructive passions, relationships between men and women, and the institution of family, that in the end still leaves room for hope.",
      ],
    },
  },
];
