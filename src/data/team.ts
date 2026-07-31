export type TeamMember = {
  id: string
  name: string
  nameEn: string
  role: string
  bio: string
  avatar: string
  motion?: string
}

export type Project = {
  id: string
  title: string
  summary: string
  tags: string[]
  href?: string
}

export type ContactLink = {
  id: string
  label: string
  href: string
  hint?: string
}

export const brand = {
  name: 'Persian Code',
  tagline: 'تیم توسعه نرم‌افزار — از ایده تا محصول زنده',
  email: '1386parham1386@gmail.com',
  site: 'https://de.diamonddev.online',
}

export const members: TeamMember[] = [
  {
    id: 'parham',
    name: 'پرهام',
    nameEn: 'Parham',
    role: 'بنیان‌گذار / فول‌استک',
    bio: 'معماری محصول، بک‌اند و زیرساخت — از پنل تا ربات و وب.',
    avatar: '/motion/posters/member.svg',
    motion: '/motion/member-parham.mp4',
  },
  {
    id: 'member-2',
    name: 'هم‌تیمی',
    nameEn: 'Teammate',
    role: 'فرانت‌اند',
    bio: 'UI دقیق، تجربه موبایل و موشن وب برای سایت‌های واقعی.',
    avatar: '/motion/posters/member.svg',
    motion: '/motion/member-2.mp4',
  },
  {
    id: 'member-3',
    name: 'هم‌تیمی',
    nameEn: 'Teammate',
    role: 'محصول / طراحی',
    bio: 'تعریف مسئله، جریان کاربر و هویت بصری قابل تحویل.',
    avatar: '/motion/posters/member.svg',
    motion: '/motion/member-3.mp4',
  },
]

export const projects: Project[] = [
  {
    id: 'abzarkala',
    title: 'ابزارکالا',
    summary: 'فروشگاه آنلاین با کاتالوگ، سبد خرید و پنل مدیریت محتوا.',
    tags: ['React', 'E-commerce'],
  },
  {
    id: 'harir',
    title: 'کافه حریر',
    summary: 'لندینگ و منوی دیجیتال برای تجربه حضوری و QR.',
    tags: ['Landing', 'QR'],
  },
  {
    id: 'sanii',
    title: 'ربات فروش',
    summary: 'فروش خودکار، کیف‌پول و اتصال به پنل سرویس.',
    tags: ['Telegram', 'Backend'],
  },
]

export const contacts: ContactLink[] = [
  {
    id: 'email',
    label: 'ایمیل',
    href: `mailto:${brand.email}`,
    hint: brand.email,
  },
  {
    id: 'site',
    label: 'پنل / دامنه',
    href: brand.site,
    hint: 'de.diamonddev.online',
  },
]

export const motionAssets = {
  hero: '/motion/hero-loop.mp4',
  heroPoster: '/motion/posters/hero.svg',
  work: '/motion/work-atmosphere.mp4',
  workPoster: '/motion/posters/work.svg',
}
