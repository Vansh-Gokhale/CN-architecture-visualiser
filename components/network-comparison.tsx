"use client"

import { useState } from "react"
import LayerStack from "./layer-stack"
import LayerDetails from "./layer-details"
import ConnectionLines from "./connection-lines"

const osiLayers = [
  { id: "osi-7", name: "Application Layer", color: "bg-green-100 dark:bg-green-900" },
  { id: "osi-6", name: "Presentation Layer", color: "bg-green-200 dark:bg-green-800" },
  { id: "osi-5", name: "Session Layer", color: "bg-green-300 dark:bg-green-700" },
  { id: "osi-4", name: "Transport Layer", color: "bg-green-400 dark:bg-green-600" },
  { id: "osi-3", name: "Network Layer", color: "bg-green-500 dark:bg-green-500" },
  { id: "osi-2", name: "Data Link Layer", color: "bg-green-600 dark:bg-green-400" },
  { id: "osi-1", name: "Physical Layer", color: "bg-green-700 dark:bg-green-300" },
]

const tcpipLayers = [
  { id: "tcp-4", name: "Application Layer", color: "bg-emerald-100 dark:bg-emerald-900" },
  { id: "tcp-3", name: "Transport Layer", color: "bg-emerald-300 dark:bg-emerald-700" },
  { id: "tcp-2", name: "Internet Layer", color: "bg-emerald-500 dark:bg-emerald-500" },
  { id: "tcp-1", name: "Network Access Layer", color: "bg-emerald-700 dark:bg-emerald-300" },
]

const layerDetailsMap: Record<
  string,
  {
    title: string
    description: string
    function: string
    responsibilities: string[]
    protocols: string[]
    devices: string[]
    dataUnit: string
    examples: string[]
  }
> = {
  "osi-7": {
    title: "OSI Layer 7: Application Layer",
    description:
      "The topmost layer that directly interacts with user applications and provides network services. This layer handles user authentication, data encryption, and application-level protocols.",
    function: "Provides network services directly to end-user applications and services",
    responsibilities: [
      "User authentication and authorization",
      "Data encryption and decryption",
      "Application-level protocol implementation",
      "Resource sharing and remote file access",
      "Email services and directory services",
    ],
    protocols: ["HTTP", "HTTPS", "FTP", "SMTP", "DNS", "Telnet", "SSH", "POP3", "IMAP"],
    devices: ["Web browsers", "Email clients", "File transfer applications"],
    dataUnit: "Data/Message",
    examples: [
      "Browsing websites with HTTP/HTTPS",
      "Sending emails via SMTP",
      "Downloading files via FTP",
      "Domain name resolution via DNS",
    ],
  },
  "osi-6": {
    title: "OSI Layer 6: Presentation Layer",
    description:
      "Translates data between the application layer and lower layers. Handles data encryption, compression, and format conversion to ensure data is readable by the receiving application.",
    function: "Translates, encrypts, and compresses data for transmission",
    responsibilities: [
      "Data encryption and decryption",
      "Data compression and decompression",
      "Character code translation (ASCII, EBCDIC)",
      "Image and video format conversion",
      "Data formatting and syntax translation",
    ],
    protocols: ["SSL/TLS", "JPEG", "MPEG", "GIF", "ASCII", "EBCDIC"],
    devices: ["Encryption/decryption engines", "Compression utilities"],
    dataUnit: "Data",
    examples: [
      "HTTPS encryption for secure web browsing",
      "JPEG image compression",
      "Video codec conversion (MPEG)",
      "Character encoding translation",
    ],
  },
  "osi-5": {
    title: "OSI Layer 5: Session Layer",
    description:
      "Manages and maintains connections between applications. Handles session establishment, maintenance, and termination, including dialog control and synchronization.",
    function: "Establishes, maintains, and terminates communication sessions",
    responsibilities: [
      "Session establishment and termination",
      "Dialog control and synchronization",
      "Token management for data exchange",
      "Session recovery and checkpointing",
      "Connection management between applications",
    ],
    protocols: ["NetBIOS", "PPTP", "RPC", "RTCP", "SMPP"],
    devices: ["Session management software", "Application servers"],
    dataUnit: "Data",
    examples: [
      "Video conferencing session management",
      "Remote procedure calls (RPC)",
      "Database connection sessions",
      "Interactive login sessions",
    ],
  },
  "osi-4": {
    title: "OSI Layer 4: Transport Layer",
    description:
      "Provides end-to-end communication and data flow control. Ensures complete data transfer with error checking, sequencing, and reliability management.",
    function: "Manages end-to-end communication and data delivery reliability",
    responsibilities: [
      "End-to-end data delivery",
      "Flow control and congestion management",
      "Error detection and correction",
      "Sequencing and reassembly of data",
      "Port-based communication",
    ],
    protocols: ["TCP", "UDP", "SCTP", "DCCP"],
    devices: ["Firewalls", "Load balancers", "Gateways"],
    dataUnit: "Segment (TCP) / Datagram (UDP)",
    examples: [
      "TCP for reliable file transfer",
      "UDP for real-time video streaming",
      "Port-based service identification",
      "Connection-oriented vs connectionless communication",
    ],
  },
  "osi-3": {
    title: "OSI Layer 3: Network Layer",
    description:
      "Handles routing and logical addressing. Determines the best path for data packets across networks using IP addresses and routing protocols.",
    function: "Routes data packets across networks using logical addressing",
    responsibilities: [
      "Logical addressing (IP addresses)",
      "Routing and path determination",
      "Packet forwarding",
      "Network congestion management",
      "Quality of Service (QoS) implementation",
    ],
    protocols: ["IP (IPv4/IPv6)", "ICMP", "IGMP", "IPsec", "BGP", "OSPF", "RIP"],
    devices: ["Routers", "Layer 3 switches", "Firewalls"],
    dataUnit: "Packet",
    examples: [
      "IP routing between networks",
      "ICMP ping for network diagnostics",
      "BGP for inter-domain routing",
      "VPN tunneling with IPsec",
    ],
  },
  "osi-2": {
    title: "OSI Layer 2: Data Link Layer",
    description:
      "Manages physical addressing and frame delivery. Handles MAC addresses, switches, and ensures reliable delivery of frames between adjacent network nodes.",
    function: "Provides reliable frame delivery between adjacent network nodes",
    responsibilities: [
      "Physical addressing (MAC addresses)",
      "Frame formatting and transmission",
      "Error detection at frame level",
      "Media access control",
      "Switch operations and VLAN management",
    ],
    protocols: ["Ethernet", "PPP", "Frame Relay", "ATM", "HDLC", "802.11 (WiFi)"],
    devices: ["Switches", "Network interface cards (NICs)", "Bridges"],
    dataUnit: "Frame",
    examples: [
      "Ethernet frame transmission",
      "MAC address resolution (ARP)",
      "WiFi communication",
      "VLAN segmentation",
    ],
  },
  "osi-1": {
    title: "OSI Layer 1: Physical Layer",
    description:
      "Deals with physical transmission of data. Includes cables, connectors, electrical signals, and the actual hardware that transmits bits over the network medium.",
    function: "Transmits raw bits over physical network media",
    responsibilities: [
      "Physical transmission of bits",
      "Electrical signal generation and detection",
      "Cable and connector specifications",
      "Modulation and demodulation",
      "Physical topology definition",
    ],
    protocols: ["Ethernet", "USB", "Fiber Optic", "Radio Waves", "DSL", "Bluetooth"],
    devices: ["Cables", "Hubs", "Repeaters", "Network interface cards"],
    dataUnit: "Bit",
    examples: [
      "Copper twisted-pair cables",
      "Fiber optic cables",
      "Wireless radio transmission",
      "Electrical signal encoding",
    ],
  },
  "tcp-4": {
    title: "TCP/IP Layer 4: Application Layer",
    description:
      "Combines OSI layers 5, 6, and 7. Provides all user services and applications including web browsing, email, file transfer, and remote access.",
    function: "Provides user applications and network services",
    responsibilities: [
      "User application services",
      "Data encryption and compression",
      "Session management",
      "User authentication",
      "Resource sharing and remote access",
    ],
    protocols: ["HTTP", "HTTPS", "FTP", "SMTP", "DNS", "SSH", "Telnet", "POP3", "IMAP"],
    devices: ["Web servers", "Email servers", "Application servers"],
    dataUnit: "Data/Message",
    examples: [
      "Web browsing with HTTP/HTTPS",
      "Email transmission via SMTP",
      "Secure shell access via SSH",
      "Domain name resolution via DNS",
    ],
  },
  "tcp-3": {
    title: "TCP/IP Layer 3: Transport Layer",
    description:
      "Corresponds to OSI Layer 4. Manages end-to-end communication and reliability. Includes both connection-oriented (TCP) and connectionless (UDP) protocols.",
    function: "Manages end-to-end communication and data delivery",
    responsibilities: [
      "End-to-end data delivery",
      "Flow control and error handling",
      "Port-based communication",
      "Connection management",
      "Data sequencing and reassembly",
    ],
    protocols: ["TCP", "UDP", "SCTP", "DCCP"],
    devices: ["Firewalls", "Load balancers", "Gateways"],
    dataUnit: "Segment (TCP) / Datagram (UDP)",
    examples: [
      "TCP for reliable web page delivery",
      "UDP for online gaming",
      "Port numbers for service identification",
      "Connection establishment and termination",
    ],
  },
  "tcp-2": {
    title: "TCP/IP Layer 2: Internet Layer",
    description:
      "Corresponds to OSI Layer 3. Handles routing and logical addressing. Manages IP addresses and determines the best path for data packets across networks.",
    function: "Routes data packets across networks using IP addresses",
    responsibilities: [
      "IP addressing and routing",
      "Packet forwarding",
      "Path determination",
      "Network congestion management",
      "Quality of Service (QoS)",
    ],
    protocols: ["IP (IPv4/IPv6)", "ICMP", "IGMP", "IPsec", "BGP", "OSPF"],
    devices: ["Routers", "Layer 3 switches"],
    dataUnit: "Packet",
    examples: [
      "IPv4 and IPv6 routing",
      "ICMP ping and traceroute",
      "BGP routing between ISPs",
      "VPN with IPsec encryption",
    ],
  },
  "tcp-1": {
    title: "TCP/IP Layer 1: Network Access Layer",
    description:
      "Combines OSI layers 1 and 2. Handles physical transmission and hardware addressing. Manages the actual network interface and physical media.",
    function: "Handles physical transmission and hardware addressing",
    responsibilities: [
      "Physical transmission of data",
      "Hardware addressing (MAC)",
      "Frame formatting",
      "Physical media management",
      "Network interface operations",
    ],
    protocols: ["Ethernet", "PPP", "Frame Relay", "ATM", "802.11 (WiFi)"],
    devices: ["Network interface cards", "Switches", "Cables", "Hubs"],
    dataUnit: "Frame/Bit",
    examples: [
      "Ethernet frame transmission",
      "WiFi wireless communication",
      "MAC address resolution",
      "Physical cable connections",
    ],
  },
}

export default function NetworkComparison() {
  const [selectedLayer, setSelectedLayer] = useState<string>("osi-7")

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-12 text-foreground">OSI vs. TCP/IP Model Comparison</h1>

      {/* Main Comparison Container */}
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* OSI Model */}
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">OSI Model</h2>
          <LayerStack layers={osiLayers} selectedLayer={selectedLayer} onSelectLayer={setSelectedLayer} />
        </div>

        {/* TCP/IP Model */}
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">TCP/IP Model</h2>
          <LayerStack layers={tcpipLayers} selectedLayer={selectedLayer} onSelectLayer={setSelectedLayer} />
        </div>

        {/* Connection Lines - Hidden on mobile */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <ConnectionLines />
        </div>
      </div>

      {/* Layer Details Section */}
      <LayerDetails
        selectedLayer={selectedLayer}
        details={layerDetailsMap[selectedLayer] || layerDetailsMap["osi-7"]}
      />
    </div>
  )
}
