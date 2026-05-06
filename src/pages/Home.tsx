export default function Home() {
  return <div></div>;
}import { useState } fromimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVerticalimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scanimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type Menuimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] =import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<Menuimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useStateimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a1import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Deviceimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 constimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentViewimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu =import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu = (menu: MenuType) => {
 setActiveMenu(activeMenu === menu ? null :import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu = (menu: MenuType) => {
 setActiveMenu(activeMenu === menu ? null : menu);
 };
 const handleLongPress =import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu = (menu: MenuType) => {
 setActiveMenu(activeMenu === menu ? null : menu);
 };
 const handleLongPress = () => {
 setShowLongPressMenu(trueimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu = (menu: MenuType) => {
 setActiveMenu(activeMenu === menu ? null : menu);
 };
 const handleLongPress = () => {
 setShowLongPressMenu(true);
 };
 if (currentView === "chat" && selectedDevice) {
 return (<div className="min-h-screen bg-black text-whiteimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu = (menu: MenuType) => {
 setActiveMenu(activeMenu === menu ? null : menu);
 };
 const handleLongPress = () => {
 setShowLongPressMenu(true);
 };
 if (currentView === "chat" && selectedDevice) {
 return (<div className="min-h-screen bg-black text-white flex flex-col">
 <div className="fleximport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu = (menu: MenuType) => {
 setActiveMenu(activeMenu === menu ? null : menu);
 };
 const handleLongPress = () => {
 setShowLongPressMenu(true);
 };
 if (currentView === "chat" && selectedDevice) {
 return (<div className="min-h-screen bg-black text-white flex flex-col">
 <div className="flex items-center justify-between px-4 py-4import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu = (menu: MenuType) => {
 setActiveMenu(activeMenu === menu ? null : menu);
 };
 const handleLongPress = () => {
 setShowLongPressMenu(true);
 };
 if (currentView === "chat" && selectedDevice) {
 return (<div className="min-h-screen bg-black text-white flex flex-col">
 <div className="flex items-center justify-between px-4 py-4">
 <button onClick={handleBack} className="w-10 h-10 roundedimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu = (menu: MenuType) => {
 setActiveMenu(activeMenu === menu ? null : menu);
 };
 const handleLongPress = () => {
 setShowLongPressMenu(true);
 };
 if (currentView === "chat" && selectedDevice) {
 return (<div className="min-h-screen bg-black text-white flex flex-col">
 <div className="flex items-center justify-between px-4 py-4">
 <button onClick={handleBack} className="w-10 h-10 rounded-full bg-gray-800 flex items-centerimport { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu = (menu: MenuType) => {
 setActiveMenu(activeMenu === menu ? null : menu);
 };
 const handleLongPress = () => {
 setShowLongPressMenu(true);
 };
 if (currentView === "chat" && selectedDevice) {
 return (<div className="min-h-screen bg-black text-white flex flex-col">
 <div className="flex items-center justify-between px-4 py-4">
 <button onClick={handleBack} className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors">
 <ArrowRight className="import { useState } from "react";
import { Smartphone, ArrowRight, Settings, MessageCircle, Plus, MoreVertical, Copy, Forward, Trash2, CheckSquare, Type, Image, FileText, Scan, QrCode, RefreshCw } from "lucide-react";
interface Device {
 id: string;
 name: string;
 url: string;
}
interface Message {
 id: string;
 content: string;
 timestamp: string;
}
type MenuType = "plus" | "three-dots" | "long-press" | null;
export default function Home() {
 const [currentView, setCurrentView] = useState<"home" | "chat">("home");
 const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
 const [activeMenu, setActiveMenu] = useState<MenuType>(null);
 const [showLongPressMenu, setShowLongPressMenu] = useState(false);
 const devices: Device[] = [
 { id: "1", name: "iPad", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 { id: "2", name: "Redmi M2012K11AC", url: "https://nano.nachoneko.cn/api/v1/cl..." },
 ];
 const messages: Message[] = [
 { id: "1", content: "https://nano.nachoneko.cn/api/v1/client/subscribe?token=07168598a3ca4ea6f4bc932a187cc816", timestamp: "2026/03/22 04:15" },
 ];
 const handleDeviceClick = (device: Device) => {
 setSelectedDevice(device);
 setCurrentView("chat");
 };
 const handleBack = () => {
 setCurrentView("home");
 setSelectedDevice(null);
 setActiveMenu(null);
 setShowLongPressMenu(false);
 };
 const openMenu = (menu: MenuType) => {
 setActiveMenu(activeMenu === menu ? null : menu);
 };
 const handleLongPress = () => {
 setShowLongPressMenu(true);
 };
 if (currentView === "chat" && selectedDevice) {
 return (<div className="min-h-screen bg-black text-white flex flex-col">
 <div className="flex items-center justify-between px-4 py-4">
 <button onClick={handleBack} className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors">
 <ArrowRight className="w-5 h-5 rotate-180"/>
 </button>
 <div className