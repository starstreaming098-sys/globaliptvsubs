import netflixLogo from "@/assets/logos/netflix.png";
import amazonPrimeLogo from "@/assets/logos/amazon-prime.png";
import hboMaxLogo from "@/assets/logos/hbo-max.png";
import youtubePremiumLogo from "@/assets/logos/youtube-premium.png";
import opplexLogo from "@/assets/logos/opplex.png";
import b1gLogo from "@/assets/logos/b1g.png";
import starShareLogo from "@/assets/logos/starshare.png";
import trexLogo from "@/assets/logos/trex.png";
import chaupalLogo from "@/assets/logos/chaupal.png";
import geoLogo from "@/assets/logos/geo.png";
import bossLogo from "@/assets/logos/boss.png";
import zainLogo from "@/assets/logos/5g-zain-tv.png";
import rolexLogo from "@/assets/logos/rolex.png";
import filexLogo from "@/assets/logos/filex.png";
import plixiLogo from "@/assets/logos/plixi.png";
import megaOttLogo from "@/assets/logos/mega-ott.png";
import strong8kLogo from "@/assets/logos/strong-8k.png";
import strong4kLogo from "@/assets/logos/strong-4k.png";
import lionOttLogo from "@/assets/logos/lion-ott.png";
import goldenOttLogo from "@/assets/logos/golden-ott.png";
import dinoOttLogo from "@/assets/logos/dino-ott.png";
import extraOttLogo from "@/assets/logos/extra-ott.png";
import surfsharkLogo from "@/assets/logos/surfshark.png";
import nordvpnLogo from "@/assets/logos/nordvpn.png";
import expressvpnLogo from "@/assets/logos/expressvpn.png";

export type Category = "ott" | "iptv" | "vpn";

export interface Service {
  id: string;
  name: string;
  category: Category;
  description: string;
  features: string[];
  logo?: string;
}

const iptv = (id: string, name: string, description: string, features: string[], logo?: string): Service => ({
  id, name, category: "iptv", description, features, logo,
});

export const ottServices: Service[] = [
  { id: "youtube-premium", name: "YouTube Premium", category: "ott", description: "Ad-free YouTube, background play and YouTube Music.", features: ["No Ads", "Background Play", "Offline Downloads", "YouTube Music"], logo: youtubePremiumLogo },
  { id: "netflix", name: "Netflix", category: "ott", description: "Unlimited movies and TV shows in stunning quality.", features: ["4K Ultra HD", "Multiple Screens", "Offline Downloads", "No Ads"], logo: netflixLogo },
  { id: "amazon-prime", name: "Prime Amazon", category: "ott", description: "Exclusive originals, movies and live sports.", features: ["4K Streaming", "Prime Originals", "Live Sports", "Multiple Profiles"], logo: amazonPrimeLogo },
  { id: "hbo-max", name: "HBO Max", category: "ott", description: "Blockbuster movies and award-winning series.", features: ["4K HDR", "Dolby Atmos", "Exclusive Premieres", "Downloads"], logo: hboMaxLogo },
  { id: "chaupal", name: "Chaupal", category: "ott", description: "Latest Punjabi, Hindi and regional movies and shows.", features: ["Regional Content", "HD Quality", "New Releases", "Multi-device"], logo: chaupalLogo },
];

const liveFeatures = ["Live TV Channels", "Movies & Series", "Anti-freeze", "All Devices"];

export const iptvServices: Service[] = [
  iptv("starshare", "Starshare", "Huge library of international and local channels.", ["Multi-language", "HD / 4K", "Live Events", "EPG Guide"], starShareLogo),
  iptv("b1g", "B1G", "Live sports, news and entertainment in one place.", ["Live Sports", "HD Streaming", "Catch-up", "All Devices"], b1gLogo),
  iptv("geo", "Geo", "Geo channels, dramas and news streamed live.", ["Pakistani Channels", "Live News", "Dramas", "HD Quality"], geoLogo),
  iptv("opplex", "Opplex", "Premium IPTV with thousands of live channels.", ["HD Quality", "Live TV", "VOD Library", "Multi-device"], opplexLogo),
  iptv("boss", "Boss", "Stable IPTV server with sports and entertainment.", liveFeatures, bossLogo),
  iptv("5g-zain-tv", "5G / Zain TV", "Fast 5G-grade IPTV with rich channel lineup.", liveFeatures, zainLogo),
  iptv("rolex", "Rolex", "Premium server with stable live and VOD streams.", liveFeatures, rolexLogo),
  iptv("filex", "Filex", "Reliable server packed with movies and series.", liveFeatures, filexLogo),
  iptv("plixi", "Plixi", "Smooth streaming for live TV and on-demand.", liveFeatures, plixiLogo),
  iptv("mega-ott", "Mega OTT", "Massive OTT server with global coverage.", liveFeatures, megaOttLogo),
  iptv("strong-8k", "Strong 8K", "Ultra-high-quality streams up to 8K.", ["8K / 4K", "Live Sports", "VOD Library", "Anti-freeze"], strong8kLogo),
  iptv("strong-4k", "Strong 4K", "Crisp 4K live channels and movies.", ["4K / FHD", "Live Sports", "VOD Library", "Anti-freeze"], strong4kLogo),
  iptv("lion-ott", "Lion OTT", "Powerful OTT with sports and PPV events.", liveFeatures, lionOttLogo),
  iptv("golden-ott", "Golden OTT", "Gold-standard stability for live TV.", liveFeatures, goldenOttLogo),
  iptv("dino-ott", "Dino OTT", "Big channel list with full EPG support.", liveFeatures, dinoOttLogo),
  iptv("extra-ott", "Extra OTT", "Extra channels, extra content, extra value.", liveFeatures, extraOttLogo),
  iptv("trex", "Trex", "IPTV service with global channel coverage.", ["10,000+ Channels", "4K Support", "EPG Guide", "Catch-up TV"], trexLogo),
];

export const vpnServices: Service[] = [
  { id: "surfshark", name: "Surfshark", category: "vpn", description: "Unlimited devices, top-tier security and speed.", features: ["Unlimited Devices", "Global Servers", "No-Logs Policy", "Ad Blocker"], logo: surfsharkLogo },
  { id: "nordvpn", name: "NordVPN", category: "vpn", description: "Industry-leading VPN with strong encryption.", features: ["Global Servers", "Double VPN", "No Logs", "Threat Protection"], logo: nordvpnLogo },
  { id: "expressvpn", name: "ExpressVPN", category: "vpn", description: "Ultra-fast VPN with servers in 94 countries.", features: ["94 Countries", "High Speed", "Kill Switch", "No Logs"], logo: expressvpnLogo },
];

export const allServices = [...ottServices, ...iptvServices, ...vpnServices];
