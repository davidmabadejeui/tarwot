import type { SVGProps } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CircleAlert,
  Bell,
  BookOpen,
  BriefcaseBusiness,
  Compass,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Flame,
  Globe,
  Grid2X2,
  House,
  ImagePlus,
  LayoutGrid,
  Layers,
  Link2,
  Lock,
  LogOut,
  Menu,
  Pencil,
  Play,
  Plus,
  Search,
  Settings,
  Share2,
  Sparkles,
  Shield,
  Trash2,
  TrendingUp,
  TriangleAlert,
  Target,
  Trophy,
  UserRound,
  Users,
  CircleHelp,
  X,
} from 'lucide-react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number; color?: string; active?: boolean };

function L({ icon: Icon, size = 16, color = 'currentColor', active: _active, ...rest }: IconProps & { icon: any }) {
  return <Icon size={size} color={color} strokeWidth={2} aria-hidden="true" {...rest} />;
}

export function IconHome(props: IconProps) { return <L icon={House} size={20} {...props} />; }
export function IconSearch(props: IconProps) { return <L icon={Search} size={20} {...props} />; }
export function IconExplore(props: IconProps) { return <L icon={Compass} size={20} {...props} />; }
export function IconLibrary(props: IconProps) { return <L icon={BookOpen} size={20} {...props} />; }
export function IconPortfolio(props: IconProps) { return <L icon={BriefcaseBusiness} size={20} {...props} />; }
export function IconBell(props: IconProps) { return <L icon={Bell} size={20} {...props} />; }
export function IconChevronDown(props: IconProps) { return <L icon={ChevronDown} size={props.size ?? 14} {...props} />; }
export function IconChevronDownSmall(props: IconProps) { return <L icon={ChevronDown} size={props.size ?? 12} {...props} />; }
export function IconArrowRight(props: IconProps) { return <L icon={ArrowRight} size={props.size ?? 16} {...props} />; }
export function IconArrowLeft(props: IconProps) { return <L icon={ArrowLeft} size={props.size ?? 16} {...props} />; }
export function IconArrowUpRight(props: IconProps) { return <L icon={ArrowUpRight} size={props.size ?? 16} {...props} />; }
export function IconLink(props: IconProps) { return <L icon={Link2} size={props.size ?? 16} {...props} />; }
export function IconPlus(props: IconProps) { return <L icon={Plus} size={props.size ?? 16} {...props} />; }
export function IconCheck(props: IconProps) { return <L icon={Check} size={props.size ?? 16} {...props} />; }
export function IconClock(props: IconProps) { return <L icon={Clock3} size={props.size ?? 16} {...props} />; }
export function IconPlay(props: IconProps) { return <L icon={Play} size={props.size ?? 16} {...props} />; }
export function IconMenu(props: IconProps) { return <L icon={Menu} size={props.size ?? 20} {...props} />; }
export function IconClose(props: IconProps) { return <L icon={X} size={props.size ?? 20} {...props} />; }
export function IconFire(props: IconProps) { return <L icon={Flame} size={props.size ?? 20} {...props} />; }
export function IconBook(props: IconProps) { return <L icon={BookOpen} size={props.size ?? 20} {...props} />; }
export function IconTarget(props: IconProps) { return <L icon={Target} size={props.size ?? 20} {...props} />; }
export function IconCopy(props: IconProps) { return <L icon={Copy} size={props.size ?? 16} {...props} />; }
export function IconExternal(props: IconProps) { return <L icon={ExternalLink} size={props.size ?? 16} {...props} />; }
export function IconGrid(props: IconProps) { return <L icon={Grid2X2} size={props.size ?? 16} {...props} />; }
export function IconTrophy(props: IconProps) { return <L icon={Trophy} size={props.size ?? 20} {...props} />; }
export function IconPencil(props: IconProps) { return <L icon={Pencil} size={props.size ?? 16} {...props} />; }
export function IconShare(props: IconProps) { return <L icon={Share2} size={props.size ?? 16} {...props} />; }
export function IconSettings(props: IconProps) { return <L icon={Settings} size={props.size ?? 16} {...props} />; }
export function IconLogout(props: IconProps) { return <L icon={LogOut} size={props.size ?? 16} {...props} />; }
export function IconUser(props: IconProps) { return <L icon={UserRound} size={props.size ?? 16} {...props} />; }
export function IconGlobe(props: IconProps) { return <L icon={Globe} size={props.size ?? 16} {...props} />; }
export function IconChevronLeft(props: IconProps) { return <L icon={ChevronLeft} size={props.size ?? 16} {...props} />; }
export function IconChevronRight(props: IconProps) { return <L icon={ChevronRight} size={props.size ?? 16} {...props} />; }
export function IconLayoutGrid(props: IconProps) { return <L icon={LayoutGrid} size={props.size ?? 16} {...props} />; }
export function IconImagePlus(props: IconProps) { return <L icon={ImagePlus} size={props.size ?? 16} {...props} />; }



export function IconAlert(props: IconProps) { return <L icon={TriangleAlert} size={props.size ?? 16} {...props} />; }
export function IconAlertCircle(props: IconProps) { return <L icon={CircleAlert} size={props.size ?? 16} {...props} />; }
export function IconHelp(props: IconProps) { return <L icon={CircleHelp} size={props.size ?? 16} {...props} />; }
export function IconLock(props: IconProps) { return <L icon={Lock} size={props.size ?? 16} {...props} />; }
export function IconShield(props: IconProps) { return <L icon={Shield} size={props.size ?? 16} {...props} />; }
export function IconTrash(props: IconProps) { return <L icon={Trash2} size={props.size ?? 16} {...props} />; }
export function IconVerified(props: IconProps) { return <L icon={BadgeCheck} size={props.size ?? 16} {...props} />; }
export function IconTrend(props: IconProps) { return <L icon={TrendingUp} size={props.size ?? 16} {...props} />; }
export function IconDownload(props: IconProps) { return <L icon={Download} size={props.size ?? 16} {...props} />; }

export function IconPeople(props: IconProps) { return <L icon={Users} size={props.size ?? 16} {...props} />; }
export function IconEye(props: IconProps) { return <L icon={Eye} size={props.size ?? 16} {...props} />; }
export function IconSparkle(props: IconProps) { return <L icon={Sparkles} size={props.size ?? 16} {...props} />; }
export function IconLayers(props: IconProps) { return <L icon={Layers} size={props.size ?? 16} {...props} />; }


export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 2.5 14.9 8.3l6.4.93-4.63 4.52 1.1 6.38L12 17.12 6.23 20.13l1.1-6.38L2.7 9.23l6.4-.93L12 2.5Z" fill="currentColor" />
      <path d="M9.2 9.4h5.6M12 9.4v5.8" stroke="#007BA7" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
