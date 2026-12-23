/* 由 scripts/build_roadmap.py 从 roadmap_topics.json 与 docs/ 自动生成，请勿手改 */
window.ROADMAP_DATA = {
  "generated": "2026-12-23",
  "repoBase": "https://github.com/vow0328/embedded-learning-guide/blob/master/",
  "routes": [
    {
      "id": "all",
      "label": "全部"
    },
    {
      "id": "software",
      "label": "软件路线"
    },
    {
      "id": "hardware",
      "label": "硬件路线"
    },
    {
      "id": "fullstack",
      "label": "全栈路线"
    }
  ],
  "routeLabels": {
    "common": "通用",
    "software": "软件",
    "hardware": "硬件",
    "fullstack": "全栈"
  },
  "priorityLabels": {
    "required": "必学",
    "recommended": "推荐",
    "optional": "选学"
  },
  "weightLabels": {
    "3": "核心",
    "2": "常用",
    "1": "了解",
    "0": "非重点"
  },
  "roleGroups": [
    {
      "id": "software",
      "label": "软件与固件"
    },
    {
      "id": "control-iot",
      "label": "控制与物联网"
    },
    {
      "id": "linux-fpga",
      "label": "Linux 与数字逻辑"
    },
    {
      "id": "hardware",
      "label": "硬件与测试"
    },
    {
      "id": "system",
      "label": "跨界与整机"
    }
  ],
  "roles": [
    {
      "id": "mcu-software",
      "label": "MCU 软件工程师",
      "summary": "岗位数量最多的主流方向：用 C 写裸机或 RTOS 固件，把外设、通信协议和产品逻辑连起来。",
      "weights": {
        "adc": 2,
        "bootloader": 2,
        "build-system": 2,
        "c-lang": 3,
        "can": 1,
        "code-architecture": 2,
        "code-quality": 1,
        "computer-org": 2,
        "cortex-m": 2,
        "data-structures": 2,
        "datasheet": 2,
        "debugger": 2,
        "debugging": 3,
        "dma": 2,
        "docs-review": 1,
        "flash": 2,
        "freertos": 2,
        "git": 2,
        "glossary": 1,
        "gpio": 3,
        "i2c": 2,
        "interfaces": 3,
        "interrupts": 3,
        "job-prep": 2,
        "learning-path": 1,
        "mcu-peripherals": 3,
        "measurement": 1,
        "memory-layout": 2,
        "pointers": 3,
        "project-ladder": 2,
        "requirements": 1,
        "resource-map": 1,
        "role-map": 1,
        "rs485": 1,
        "rtos-basics": 2,
        "rtos-pitfalls": 1,
        "rtos-selection": 1,
        "rtos-sync": 2,
        "spi": 2,
        "tcpip": 1,
        "testing": 2,
        "timers": 3,
        "uart": 3,
        "wireless": 1,
        "filtering": 2,
        "control-basics": 2,
        "pid": 2
      },
      "nodes": [
        "c-lang",
        "mcu-peripherals",
        "datasheet",
        "pointers",
        "git",
        "build-system",
        "filtering",
        "interrupts",
        "cortex-m",
        "memory-layout",
        "interfaces",
        "rtos-basics",
        "code-architecture",
        "debugging",
        "testing",
        "debugger",
        "project-ladder",
        "job-prep",
        "control-basics",
        "rtos-sync"
      ],
      "links": [
        {
          "from": "c-lang",
          "to": "mcu-peripherals"
        },
        {
          "from": "c-lang",
          "to": "datasheet"
        },
        {
          "from": "mcu-peripherals",
          "to": "interfaces"
        },
        {
          "from": "mcu-peripherals",
          "to": "interrupts"
        },
        {
          "from": "interrupts",
          "to": "cortex-m"
        },
        {
          "from": "cortex-m",
          "to": "memory-layout"
        },
        {
          "from": "c-lang",
          "to": "pointers"
        },
        {
          "from": "c-lang",
          "to": "build-system"
        },
        {
          "from": "c-lang",
          "to": "code-architecture"
        },
        {
          "from": "debugger",
          "to": "debugging"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "testing",
          "to": "project-ladder"
        },
        {
          "from": "mcu-peripherals",
          "to": "rtos-basics"
        },
        {
          "from": "interrupts",
          "to": "rtos-basics"
        },
        {
          "from": "interfaces",
          "to": "rtos-basics"
        },
        {
          "from": "git",
          "to": "project-ladder"
        },
        {
          "from": "filtering",
          "to": "testing"
        },
        {
          "from": "mcu-peripherals",
          "to": "filtering"
        },
        {
          "from": "mcu-peripherals",
          "to": "control-basics"
        },
        {
          "from": "rtos-basics",
          "to": "rtos-sync"
        }
      ],
      "positions": {},
      "group": "software"
    },
    {
      "id": "bsp-driver",
      "label": "MCU 驱动 / BSP 工程师",
      "summary": "比应用软件更靠近硬件：读数据手册、操作寄存器、适配芯片与外设，用波形和寄存器定位问题。",
      "weights": {
        "adc": 2,
        "bootloader": 2,
        "build-system": 2,
        "c-lang": 3,
        "can": 1,
        "circuit-basics": 2,
        "code-architecture": 2,
        "code-quality": 2,
        "computer-org": 2,
        "cortex-m": 3,
        "data-structures": 1,
        "datasheet": 3,
        "debugger": 3,
        "debugging": 3,
        "dma": 2,
        "docs-review": 1,
        "emc": 1,
        "flash": 2,
        "freertos": 1,
        "functional-safety": 1,
        "git": 2,
        "glossary": 1,
        "gpio": 3,
        "host-tool": 1,
        "i2c": 3,
        "interfaces": 3,
        "interrupts": 3,
        "job-prep": 2,
        "learning-path": 1,
        "mcu-peripherals": 3,
        "measurement": 3,
        "memory-layout": 3,
        "pointers": 3,
        "power-design": 1,
        "project-ladder": 2,
        "protocol-stack": 1,
        "requirements": 1,
        "resource-map": 1,
        "role-map": 1,
        "rs485": 1,
        "rtos-basics": 1,
        "rtos-pitfalls": 1,
        "rtos-sync": 1,
        "schematic-pcb": 2,
        "security": 1,
        "simulation": 1,
        "spi": 3,
        "tcpip": 1,
        "testing": 2,
        "timers": 2,
        "uart": 3,
        "wireless": 1,
        "filtering": 2,
        "control-basics": 1
      },
      "nodes": [
        "c-lang",
        "mcu-peripherals",
        "datasheet",
        "pointers",
        "build-system",
        "filtering",
        "interrupts",
        "cortex-m",
        "memory-layout",
        "interfaces",
        "flash",
        "bootloader",
        "measurement",
        "debugger",
        "debugging",
        "git",
        "testing",
        "project-ladder",
        "job-prep",
        "control-basics"
      ],
      "links": [
        {
          "from": "c-lang",
          "to": "mcu-peripherals"
        },
        {
          "from": "c-lang",
          "to": "datasheet"
        },
        {
          "from": "mcu-peripherals",
          "to": "interfaces"
        },
        {
          "from": "mcu-peripherals",
          "to": "interrupts"
        },
        {
          "from": "interrupts",
          "to": "cortex-m"
        },
        {
          "from": "cortex-m",
          "to": "memory-layout"
        },
        {
          "from": "mcu-peripherals",
          "to": "flash"
        },
        {
          "from": "memory-layout",
          "to": "bootloader"
        },
        {
          "from": "c-lang",
          "to": "pointers"
        },
        {
          "from": "c-lang",
          "to": "build-system"
        },
        {
          "from": "flash",
          "to": "bootloader"
        },
        {
          "from": "measurement",
          "to": "debugging"
        },
        {
          "from": "debugger",
          "to": "debugging"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "testing",
          "to": "project-ladder"
        },
        {
          "from": "git",
          "to": "project-ladder"
        },
        {
          "from": "filtering",
          "to": "testing"
        },
        {
          "from": "mcu-peripherals",
          "to": "filtering"
        },
        {
          "from": "mcu-peripherals",
          "to": "control-basics"
        }
      ],
      "positions": {},
      "group": "software"
    },
    {
      "id": "motor-control",
      "label": "电机控制工程师",
      "summary": "先用现成驱动模块做开环调速，记录占空比与转速。再接入反馈，学习 PID、磁场定向控制（FOC）与调试。",
      "weights": {
        "adc": 3,
        "advanced-algorithms": 2,
        "algorithms-overview": 2,
        "bootloader": 1,
        "build-system": 1,
        "c-lang": 3,
        "can": 1,
        "circuit-basics": 2,
        "code-architecture": 2,
        "code-quality": 1,
        "computer-org": 1,
        "cortex-m": 1,
        "data-structures": 1,
        "datasheet": 2,
        "debugger": 2,
        "debugging": 3,
        "dma": 2,
        "docs-review": 1,
        "emc": 1,
        "filtering": 3,
        "flash": 1,
        "freertos": 2,
        "functional-safety": 1,
        "git": 1,
        "glossary": 1,
        "gpio": 1,
        "host-tool": 1,
        "i2c": 1,
        "interfaces": 2,
        "interrupts": 2,
        "job-prep": 2,
        "learning-path": 1,
        "mcu-peripherals": 3,
        "measurement": 3,
        "memory-layout": 1,
        "modular-actuator": 2,
        "motion": 2,
        "motor-basics": 3,
        "motor-control": 3,
        "motor-driver": 3,
        "pid": 3,
        "pointers": 2,
        "position-sensing": 3,
        "power-design": 2,
        "production": 1,
        "project-ladder": 2,
        "protocol-stack": 1,
        "requirements": 1,
        "resource-map": 1,
        "role-map": 1,
        "rs485": 1,
        "rtos-basics": 2,
        "rtos-pitfalls": 1,
        "rtos-sync": 1,
        "schematic-pcb": 2,
        "simulation": 2,
        "spi": 1,
        "testing": 2,
        "timers": 3,
        "uart": 1,
        "control-basics": 3
      },
      "nodes": [
        "c-lang",
        "pointers",
        "circuit-basics",
        "motor-basics",
        "motor-driver",
        "position-sensing",
        "mcu-peripherals",
        "algorithms-overview",
        "pid",
        "filtering",
        "motor-control",
        "motion",
        "measurement",
        "debugging",
        "datasheet",
        "testing",
        "simulation",
        "project-ladder",
        "job-prep",
        "interfaces",
        "control-basics",
        "advanced-algorithms"
      ],
      "links": [
        {
          "from": "c-lang",
          "to": "pointers"
        },
        {
          "from": "circuit-basics",
          "to": "motor-driver"
        },
        {
          "from": "datasheet",
          "to": "motor-driver"
        },
        {
          "from": "motor-basics",
          "to": "motor-driver"
        },
        {
          "from": "pid",
          "to": "motor-control"
        },
        {
          "from": "algorithms-overview",
          "to": "motion"
        },
        {
          "from": "algorithms-overview",
          "to": "filtering"
        },
        {
          "from": "measurement",
          "to": "debugging"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "testing",
          "to": "project-ladder"
        },
        {
          "from": "circuit-basics",
          "to": "simulation"
        },
        {
          "from": "interfaces",
          "to": "motor-control"
        },
        {
          "from": "position-sensing",
          "to": "motor-control"
        },
        {
          "from": "motor-driver",
          "to": "motor-control"
        },
        {
          "from": "filtering",
          "to": "motor-control"
        },
        {
          "from": "c-lang",
          "to": "mcu-peripherals"
        },
        {
          "from": "c-lang",
          "to": "interfaces"
        },
        {
          "from": "c-lang",
          "to": "algorithms-overview"
        },
        {
          "from": "control-basics",
          "to": "pid"
        },
        {
          "from": "motor-control",
          "to": "debugging"
        },
        {
          "from": "position-sensing",
          "to": "filtering"
        },
        {
          "from": "motor-control",
          "to": "advanced-algorithms"
        },
        {
          "from": "mcu-peripherals",
          "to": "filtering"
        },
        {
          "from": "mcu-peripherals",
          "to": "motor-control"
        },
        {
          "from": "mcu-peripherals",
          "to": "motor-driver"
        },
        {
          "from": "motor-driver",
          "to": "position-sensing"
        },
        {
          "from": "position-sensing",
          "to": "control-basics"
        },
        {
          "from": "motor-control",
          "to": "testing"
        }
      ],
      "positions": {},
      "group": "control-iot"
    },
    {
      "id": "digital-power",
      "label": "数字电源软件工程师",
      "summary": "先在仿真中固定 Buck 占空比，观察负载变化。再设计电流环与电压环，验证同步采样和保护。并网方向选学锁相环。",
      "weights": {
        "c-lang": 3,
        "mcu-peripherals": 3,
        "timers": 3,
        "adc": 3,
        "filtering": 3,
        "circuit-basics": 3,
        "power-topology": 3,
        "simulation": 3,
        "control-basics": 3,
        "pid": 3,
        "digital-power": 3,
        "testing": 3,
        "project-ladder": 3,
        "grid-pll": 1,
        "interrupts": 3,
        "measurement": 3,
        "debugging": 3,
        "datasheet": 3,
        "power-design": 2,
        "functional-safety": 2,
        "verilog": 1,
        "fpga-ip": 1,
        "job-prep": 2
      },
      "nodes": [
        "c-lang",
        "mcu-peripherals",
        "filtering",
        "circuit-basics",
        "power-topology",
        "simulation",
        "control-basics",
        "pid",
        "digital-power",
        "testing",
        "project-ladder",
        "grid-pll",
        "datasheet",
        "measurement"
      ],
      "links": [
        {
          "from": "power-topology",
          "to": "simulation"
        },
        {
          "from": "control-basics",
          "to": "pid"
        },
        {
          "from": "pid",
          "to": "digital-power"
        },
        {
          "from": "c-lang",
          "to": "mcu-peripherals"
        },
        {
          "from": "filtering",
          "to": "digital-power"
        },
        {
          "from": "digital-power",
          "to": "testing"
        },
        {
          "from": "testing",
          "to": "project-ladder"
        },
        {
          "from": "digital-power",
          "to": "grid-pll"
        },
        {
          "from": "circuit-basics",
          "to": "datasheet"
        },
        {
          "from": "datasheet",
          "to": "power-topology"
        },
        {
          "from": "mcu-peripherals",
          "to": "digital-power"
        },
        {
          "from": "mcu-peripherals",
          "to": "filtering"
        },
        {
          "from": "measurement",
          "to": "testing"
        },
        {
          "from": "simulation",
          "to": "control-basics"
        }
      ],
      "positions": {},
      "group": "control-iot"
    },
    {
      "id": "iot",
      "label": "通信与物联网工程师",
      "summary": "先用本地服务接收设备上报的第一条 MQTT 消息，再学习协议栈和安全配置。接入公网前验证认证与加密。",
      "weights": {
        "adc": 2,
        "bootloader": 2,
        "build-system": 2,
        "c-lang": 3,
        "can": 2,
        "circuit-basics": 1,
        "code-architecture": 2,
        "code-quality": 1,
        "computer-org": 1,
        "cortex-m": 1,
        "data-processing": 2,
        "data-structures": 1,
        "datasheet": 1,
        "debugger": 1,
        "debugging": 3,
        "dma": 2,
        "docs-review": 1,
        "emc": 1,
        "flash": 2,
        "freertos": 2,
        "functional-safety": 1,
        "git": 2,
        "glossary": 1,
        "gpio": 2,
        "host-tool": 2,
        "i2c": 2,
        "interfaces": 3,
        "interrupts": 2,
        "job-prep": 2,
        "learning-path": 1,
        "linux-app": 1,
        "linux-env": 1,
        "mcu-peripherals": 2,
        "measurement": 1,
        "memory-layout": 1,
        "mqtt": 3,
        "pointers": 2,
        "power-design": 1,
        "project-ladder": 2,
        "protocol-stack": 2,
        "requirements": 1,
        "resource-map": 1,
        "role-map": 1,
        "rs485": 2,
        "rtos-basics": 2,
        "rtos-pitfalls": 1,
        "rtos-selection": 1,
        "rtos-sync": 1,
        "schematic-pcb": 1,
        "security": 2,
        "simulation": 1,
        "spi": 2,
        "tcpip": 3,
        "testing": 2,
        "timers": 1,
        "uart": 3,
        "wireless": 3,
        "filtering": 2,
        "control-basics": 1
      },
      "nodes": [
        "c-lang",
        "pointers",
        "mcu-peripherals",
        "filtering",
        "interrupts",
        "interfaces",
        "tcpip",
        "wireless",
        "mqtt",
        "protocol-stack",
        "security",
        "data-processing",
        "debugging",
        "testing",
        "git",
        "build-system",
        "code-architecture",
        "project-ladder",
        "job-prep",
        "rtos-basics",
        "control-basics",
        "rtos-sync"
      ],
      "links": [
        {
          "from": "c-lang",
          "to": "pointers"
        },
        {
          "from": "c-lang",
          "to": "build-system"
        },
        {
          "from": "c-lang",
          "to": "code-architecture"
        },
        {
          "from": "c-lang",
          "to": "mcu-peripherals"
        },
        {
          "from": "tcpip",
          "to": "mqtt"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "testing",
          "to": "project-ladder"
        },
        {
          "from": "mcu-peripherals",
          "to": "interfaces"
        },
        {
          "from": "wireless",
          "to": "tcpip"
        },
        {
          "from": "git",
          "to": "project-ladder"
        },
        {
          "from": "mcu-peripherals",
          "to": "wireless"
        },
        {
          "from": "interrupts",
          "to": "rtos-basics"
        },
        {
          "from": "rtos-basics",
          "to": "project-ladder"
        },
        {
          "from": "filtering",
          "to": "data-processing"
        },
        {
          "from": "rtos-basics",
          "to": "rtos-sync"
        },
        {
          "from": "mcu-peripherals",
          "to": "filtering"
        },
        {
          "from": "mcu-peripherals",
          "to": "control-basics"
        },
        {
          "from": "interfaces",
          "to": "wireless"
        },
        {
          "from": "mqtt",
          "to": "protocol-stack"
        },
        {
          "from": "mqtt",
          "to": "security"
        },
        {
          "from": "mqtt",
          "to": "project-ladder"
        },
        {
          "from": "mqtt",
          "to": "testing"
        },
        {
          "from": "mqtt",
          "to": "debugging"
        },
        {
          "from": "mcu-peripherals",
          "to": "interrupts"
        }
      ],
      "positions": {},
      "group": "control-iot"
    },
    {
      "id": "linux-app",
      "label": "嵌入式 Linux 应用工程师",
      "summary": "先在 Linux 环境编译一个读写文件的 C 程序，再学习进程、内存和系统原理。按项目选学移植与实时性。",
      "weights": {
        "bootloader": 1,
        "build-system": 3,
        "c-lang": 3,
        "code-architecture": 2,
        "code-quality": 2,
        "computer-org": 2,
        "data-structures": 2,
        "datasheet": 1,
        "debugger": 1,
        "debugging": 3,
        "docs-review": 1,
        "flash": 1,
        "functional-safety": 1,
        "git": 3,
        "glossary": 1,
        "gpio": 1,
        "host-tool": 2,
        "i2c": 2,
        "job-prep": 2,
        "learning-path": 1,
        "linux-app": 3,
        "linux-driver": 2,
        "linux-env": 3,
        "linux-media": 1,
        "linux-port": 2,
        "linux-realtime": 2,
        "measurement": 1,
        "memory-layout": 2,
        "mqtt": 2,
        "pointers": 3,
        "project-ladder": 2,
        "protocol-stack": 2,
        "requirements": 1,
        "resource-map": 1,
        "role-map": 1,
        "rtos-basics": 1,
        "rtos-pitfalls": 1,
        "rtos-selection": 1,
        "rtos-sync": 1,
        "security": 2,
        "simulation": 1,
        "spi": 2,
        "tcpip": 3,
        "testing": 2,
        "uart": 2,
        "wireless": 2,
        "filtering": 1,
        "control-basics": 1
      },
      "nodes": [
        "c-lang",
        "pointers",
        "data-structures",
        "computer-org",
        "git",
        "build-system",
        "linux-env",
        "linux-app",
        "filtering",
        "linux-port",
        "linux-realtime",
        "tcpip",
        "debugging",
        "testing",
        "memory-layout",
        "code-architecture",
        "security",
        "project-ladder",
        "job-prep",
        "control-basics"
      ],
      "links": [
        {
          "from": "c-lang",
          "to": "pointers"
        },
        {
          "from": "c-lang",
          "to": "data-structures"
        },
        {
          "from": "c-lang",
          "to": "build-system"
        },
        {
          "from": "c-lang",
          "to": "code-architecture"
        },
        {
          "from": "linux-env",
          "to": "linux-app"
        },
        {
          "from": "linux-app",
          "to": "linux-realtime"
        },
        {
          "from": "linux-app",
          "to": "tcpip"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "testing",
          "to": "project-ladder"
        },
        {
          "from": "git",
          "to": "project-ladder"
        },
        {
          "from": "security",
          "to": "project-ladder"
        },
        {
          "from": "linux-app",
          "to": "filtering"
        },
        {
          "from": "c-lang",
          "to": "linux-app"
        },
        {
          "from": "linux-app",
          "to": "computer-org"
        },
        {
          "from": "computer-org",
          "to": "memory-layout"
        },
        {
          "from": "linux-app",
          "to": "linux-port"
        },
        {
          "from": "linux-app",
          "to": "control-basics"
        },
        {
          "from": "linux-app",
          "to": "testing"
        },
        {
          "from": "linux-app",
          "to": "project-ladder"
        },
        {
          "from": "tcpip",
          "to": "security"
        },
        {
          "from": "linux-app",
          "to": "debugging"
        }
      ],
      "positions": {},
      "group": "linux-fpga"
    },
    {
      "id": "linux-driver",
      "label": "嵌入式 Linux 驱动 / 内核工程师",
      "summary": "先在现成 Linux 环境运行用户程序，编译并加载简单驱动。再深入内核机制、启动链、系统移植和实时性。",
      "weights": {
        "adc": 2,
        "bootloader": 2,
        "build-system": 3,
        "c-lang": 3,
        "can": 1,
        "circuit-basics": 1,
        "code-architecture": 2,
        "code-quality": 2,
        "computer-org": 2,
        "data-structures": 2,
        "datasheet": 2,
        "debugger": 2,
        "debugging": 3,
        "dma": 2,
        "docs-review": 1,
        "flash": 2,
        "functional-safety": 1,
        "git": 2,
        "glossary": 1,
        "gpio": 2,
        "host-tool": 2,
        "i2c": 2,
        "interfaces": 2,
        "interrupts": 1,
        "job-prep": 2,
        "learning-path": 1,
        "linux-app": 2,
        "linux-driver": 3,
        "linux-env": 3,
        "linux-kernel-context": 3,
        "linux-media": 2,
        "linux-port": 2,
        "linux-realtime": 2,
        "mcu-peripherals": 2,
        "measurement": 2,
        "memory-layout": 3,
        "pointers": 3,
        "project-ladder": 2,
        "protocol-stack": 1,
        "requirements": 1,
        "resource-map": 1,
        "role-map": 1,
        "rs485": 1,
        "rtos-basics": 1,
        "rtos-pitfalls": 1,
        "schematic-pcb": 1,
        "security": 1,
        "simulation": 1,
        "spi": 2,
        "tcpip": 1,
        "testing": 2,
        "timers": 2,
        "uart": 2,
        "wireless": 1,
        "filtering": 1,
        "control-basics": 1
      },
      "nodes": [
        "c-lang",
        "pointers",
        "memory-layout",
        "computer-org",
        "build-system",
        "linux-env",
        "linux-app",
        "linux-kernel-context",
        "interfaces",
        "linux-driver",
        "filtering",
        "linux-port",
        "linux-realtime",
        "debugging",
        "git",
        "datasheet",
        "debugger",
        "testing",
        "project-ladder",
        "job-prep",
        "mcu-peripherals",
        "bootloader",
        "control-basics"
      ],
      "links": [
        {
          "from": "c-lang",
          "to": "pointers"
        },
        {
          "from": "c-lang",
          "to": "build-system"
        },
        {
          "from": "linux-env",
          "to": "linux-app"
        },
        {
          "from": "linux-app",
          "to": "linux-driver"
        },
        {
          "from": "debugger",
          "to": "debugging"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "testing",
          "to": "project-ladder"
        },
        {
          "from": "datasheet",
          "to": "mcu-peripherals"
        },
        {
          "from": "git",
          "to": "project-ladder"
        },
        {
          "from": "c-lang",
          "to": "mcu-peripherals"
        },
        {
          "from": "c-lang",
          "to": "interfaces"
        },
        {
          "from": "linux-driver",
          "to": "filtering"
        },
        {
          "from": "c-lang",
          "to": "linux-app"
        },
        {
          "from": "build-system",
          "to": "linux-driver"
        },
        {
          "from": "linux-driver",
          "to": "linux-kernel-context"
        },
        {
          "from": "linux-driver",
          "to": "bootloader"
        },
        {
          "from": "bootloader",
          "to": "linux-port"
        },
        {
          "from": "linux-driver",
          "to": "linux-realtime"
        },
        {
          "from": "linux-app",
          "to": "computer-org"
        },
        {
          "from": "computer-org",
          "to": "memory-layout"
        },
        {
          "from": "linux-driver",
          "to": "testing"
        },
        {
          "from": "linux-driver",
          "to": "control-basics"
        },
        {
          "from": "linux-driver",
          "to": "project-ladder"
        },
        {
          "from": "linux-driver",
          "to": "debugging"
        }
      ],
      "positions": {},
      "group": "linux-fpga"
    },
    {
      "id": "fpga",
      "label": "FPGA / 数字逻辑工程师",
      "summary": "用 Verilog 描述并行硬件逻辑：仿真、时序约束、跨时钟域、接口 IP 与软硬协同。",
      "weights": {
        "build-system": 2,
        "c-lang": 2,
        "can": 1,
        "circuit-basics": 2,
        "computer-org": 2,
        "data-structures": 1,
        "datasheet": 2,
        "debugger": 2,
        "debugging": 3,
        "dma": 1,
        "docs-review": 1,
        "emc": 1,
        "fpga-ip": 2,
        "fpga-simulation": 3,
        "functional-safety": 1,
        "git": 2,
        "glossary": 1,
        "gpio": 1,
        "host-tool": 1,
        "i2c": 2,
        "interfaces": 2,
        "interrupts": 1,
        "job-prep": 2,
        "learning-path": 1,
        "linux-app": 1,
        "linux-driver": 2,
        "linux-env": 1,
        "linux-media": 1,
        "linux-port": 1,
        "measurement": 3,
        "memory-layout": 1,
        "pointers": 1,
        "power-design": 1,
        "production": 1,
        "project-ladder": 2,
        "protocol-stack": 1,
        "requirements": 1,
        "resource-map": 1,
        "role-map": 1,
        "rs485": 1,
        "rtos-basics": 1,
        "schematic-pcb": 1,
        "security": 1,
        "simulation": 1,
        "soldering": 1,
        "spi": 2,
        "tcpip": 1,
        "testing": 2,
        "timers": 1,
        "timing": 3,
        "uart": 2,
        "verilog": 3,
        "wireless": 1,
        "filtering": 2,
        "control-basics": 2
      },
      "nodes": [
        "c-lang",
        "circuit-basics",
        "verilog",
        "filtering",
        "timing",
        "fpga-ip",
        "fpga-simulation",
        "interfaces",
        "measurement",
        "debugging",
        "testing",
        "datasheet",
        "git",
        "project-ladder",
        "job-prep",
        "control-basics"
      ],
      "links": [
        {
          "from": "circuit-basics",
          "to": "verilog"
        },
        {
          "from": "verilog",
          "to": "timing"
        },
        {
          "from": "verilog",
          "to": "fpga-simulation"
        },
        {
          "from": "verilog",
          "to": "fpga-ip"
        },
        {
          "from": "interfaces",
          "to": "fpga-ip"
        },
        {
          "from": "datasheet",
          "to": "fpga-ip"
        },
        {
          "from": "measurement",
          "to": "debugging"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "testing",
          "to": "project-ladder"
        },
        {
          "from": "git",
          "to": "project-ladder"
        },
        {
          "from": "c-lang",
          "to": "interfaces"
        },
        {
          "from": "verilog",
          "to": "filtering"
        },
        {
          "from": "filtering",
          "to": "fpga-simulation"
        },
        {
          "from": "verilog",
          "to": "control-basics"
        }
      ],
      "positions": {},
      "group": "linux-fpga"
    },
    {
      "id": "automotive",
      "label": "汽车电子工程师",
      "summary": "车载 ECU 软件与测试：CAN/CAN FD、UDS、AUTOSAR、功能安全与规范化工程流程。",
      "weights": {
        "adc": 2,
        "bootloader": 2,
        "build-system": 2,
        "c-lang": 3,
        "can": 3,
        "code-architecture": 2,
        "code-quality": 2,
        "computer-org": 2,
        "cortex-m": 2,
        "data-structures": 2,
        "datasheet": 2,
        "debugger": 2,
        "debugging": 3,
        "dma": 2,
        "docs-review": 2,
        "emc": 1,
        "flash": 2,
        "freertos": 2,
        "functional-safety": 3,
        "git": 2,
        "glossary": 1,
        "gpio": 2,
        "host-tool": 1,
        "i2c": 2,
        "interfaces": 3,
        "interrupts": 2,
        "job-prep": 2,
        "learning-path": 1,
        "linux-app": 1,
        "linux-driver": 1,
        "linux-env": 1,
        "linux-port": 1,
        "linux-realtime": 1,
        "mcu-peripherals": 2,
        "measurement": 2,
        "memory-layout": 2,
        "motor-basics": 1,
        "motor-control": 1,
        "motor-driver": 1,
        "mqtt": 1,
        "pointers": 2,
        "position-sensing": 1,
        "power-design": 1,
        "production": 1,
        "project-ladder": 2,
        "protocol-stack": 3,
        "requirements": 2,
        "resource-map": 1,
        "role-map": 1,
        "rs485": 1,
        "rtos-basics": 2,
        "rtos-pitfalls": 2,
        "rtos-selection": 1,
        "rtos-sync": 2,
        "security": 2,
        "simulation": 2,
        "soldering": 1,
        "spi": 2,
        "tcpip": 1,
        "testing": 3,
        "timers": 2,
        "uart": 2,
        "wireless": 1,
        "filtering": 2,
        "control-basics": 2
      },
      "nodes": [
        "c-lang",
        "mcu-peripherals",
        "datasheet",
        "pointers",
        "computer-org",
        "filtering",
        "interrupts",
        "cortex-m",
        "interfaces",
        "rtos-basics",
        "protocol-stack",
        "security",
        "bootloader",
        "debugging",
        "testing",
        "functional-safety",
        "requirements",
        "build-system",
        "code-architecture",
        "project-ladder",
        "job-prep",
        "control-basics",
        "rtos-sync"
      ],
      "links": [
        {
          "from": "c-lang",
          "to": "mcu-peripherals"
        },
        {
          "from": "c-lang",
          "to": "datasheet"
        },
        {
          "from": "mcu-peripherals",
          "to": "interfaces"
        },
        {
          "from": "mcu-peripherals",
          "to": "interrupts"
        },
        {
          "from": "interrupts",
          "to": "cortex-m"
        },
        {
          "from": "cortex-m",
          "to": "bootloader"
        },
        {
          "from": "computer-org",
          "to": "cortex-m"
        },
        {
          "from": "c-lang",
          "to": "pointers"
        },
        {
          "from": "c-lang",
          "to": "build-system"
        },
        {
          "from": "c-lang",
          "to": "code-architecture"
        },
        {
          "from": "requirements",
          "to": "testing"
        },
        {
          "from": "testing",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "computer-org",
          "to": "build-system"
        },
        {
          "from": "security",
          "to": "project-ladder"
        },
        {
          "from": "functional-safety",
          "to": "project-ladder"
        },
        {
          "from": "interrupts",
          "to": "rtos-basics"
        },
        {
          "from": "mcu-peripherals",
          "to": "rtos-basics"
        },
        {
          "from": "pointers",
          "to": "rtos-basics"
        },
        {
          "from": "filtering",
          "to": "testing"
        },
        {
          "from": "rtos-basics",
          "to": "rtos-sync"
        },
        {
          "from": "mcu-peripherals",
          "to": "filtering"
        },
        {
          "from": "mcu-peripherals",
          "to": "control-basics"
        },
        {
          "from": "interfaces",
          "to": "protocol-stack"
        }
      ],
      "positions": {},
      "group": "control-iot"
    },
    {
      "id": "hardware",
      "label": "嵌入式硬件工程师",
      "summary": "先画一块低压小板，完成焊接、上电检查和测量。样板调通后，再做电磁兼容验证和量产准备。",
      "weights": {
        "adc": 2,
        "bootloader": 1,
        "build-system": 1,
        "c-lang": 2,
        "can": 2,
        "circuit-basics": 3,
        "code-architecture": 1,
        "code-quality": 1,
        "computer-org": 1,
        "cortex-m": 1,
        "datasheet": 3,
        "debugger": 2,
        "debugging": 2,
        "dma": 1,
        "docs-review": 2,
        "emc": 2,
        "flash": 1,
        "fpga-ip": 1,
        "functional-safety": 1,
        "git": 1,
        "glossary": 1,
        "gpio": 2,
        "host-tool": 1,
        "i2c": 2,
        "interfaces": 2,
        "interrupts": 1,
        "job-prep": 2,
        "learning-path": 1,
        "linux-driver": 1,
        "mcu-peripherals": 2,
        "measurement": 3,
        "memory-layout": 1,
        "motor-basics": 1,
        "motor-control": 1,
        "motor-driver": 1,
        "mqtt": 1,
        "pointers": 1,
        "position-sensing": 1,
        "power-design": 3,
        "production": 2,
        "project-ladder": 2,
        "protocol-stack": 1,
        "requirements": 2,
        "resource-map": 1,
        "role-map": 1,
        "rs485": 2,
        "rtos-basics": 1,
        "rtos-pitfalls": 1,
        "rtos-sync": 1,
        "schematic-pcb": 3,
        "security": 1,
        "simulation": 2,
        "soldering": 3,
        "spi": 2,
        "tcpip": 1,
        "testing": 1,
        "timers": 1,
        "timing": 1,
        "uart": 2,
        "verilog": 1,
        "wireless": 1,
        "filtering": 1,
        "control-basics": 2
      },
      "nodes": [
        "circuit-basics",
        "datasheet",
        "measurement",
        "filtering",
        "schematic-pcb",
        "soldering",
        "simulation",
        "power-design",
        "emc",
        "mcu-peripherals",
        "interfaces",
        "debugging",
        "production",
        "requirements",
        "docs-review",
        "project-ladder",
        "job-prep",
        "control-basics"
      ],
      "links": [
        {
          "from": "circuit-basics",
          "to": "datasheet"
        },
        {
          "from": "datasheet",
          "to": "mcu-peripherals"
        },
        {
          "from": "circuit-basics",
          "to": "measurement"
        },
        {
          "from": "measurement",
          "to": "debugging"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "circuit-basics",
          "to": "schematic-pcb"
        },
        {
          "from": "circuit-basics",
          "to": "power-design"
        },
        {
          "from": "circuit-basics",
          "to": "simulation"
        },
        {
          "from": "requirements",
          "to": "schematic-pcb"
        },
        {
          "from": "docs-review",
          "to": "production"
        },
        {
          "from": "datasheet",
          "to": "interfaces"
        },
        {
          "from": "measurement",
          "to": "filtering"
        },
        {
          "from": "circuit-basics",
          "to": "control-basics"
        },
        {
          "from": "schematic-pcb",
          "to": "soldering"
        },
        {
          "from": "soldering",
          "to": "debugging"
        },
        {
          "from": "debugging",
          "to": "emc"
        },
        {
          "from": "emc",
          "to": "production"
        },
        {
          "from": "debugging",
          "to": "docs-review"
        }
      ],
      "positions": {},
      "group": "hardware"
    },
    {
      "id": "power",
      "label": "电源硬件工程师",
      "summary": "先用低压稳压器做供电仿真，观察输出与负载变化。再学开关拓扑、反馈补偿与稳定性，最后验证样板。",
      "weights": {
        "adc": 2,
        "c-lang": 1,
        "can": 1,
        "circuit-basics": 3,
        "datasheet": 3,
        "debugger": 2,
        "debugging": 2,
        "docs-review": 2,
        "emc": 3,
        "functional-safety": 2,
        "glossary": 1,
        "gpio": 1,
        "host-tool": 2,
        "i2c": 1,
        "job-prep": 2,
        "learning-path": 1,
        "measurement": 3,
        "motor-basics": 1,
        "motor-control": 1,
        "motor-driver": 1,
        "position-sensing": 1,
        "power-design": 3,
        "production": 2,
        "project-ladder": 2,
        "requirements": 2,
        "resource-map": 1,
        "role-map": 1,
        "schematic-pcb": 3,
        "security": 1,
        "simulation": 2,
        "soldering": 2,
        "spi": 1,
        "testing": 1,
        "timers": 1,
        "uart": 1,
        "power-topology": 3,
        "control-basics": 3,
        "digital-power": 1,
        "filtering": 1
      },
      "nodes": [
        "circuit-basics",
        "datasheet",
        "measurement",
        "filtering",
        "schematic-pcb",
        "soldering",
        "simulation",
        "power-design",
        "emc",
        "debugging",
        "production",
        "requirements",
        "docs-review",
        "functional-safety",
        "project-ladder",
        "job-prep",
        "power-topology",
        "control-basics"
      ],
      "links": [
        {
          "from": "circuit-basics",
          "to": "power-topology"
        },
        {
          "from": "circuit-basics",
          "to": "datasheet"
        },
        {
          "from": "circuit-basics",
          "to": "measurement"
        },
        {
          "from": "requirements",
          "to": "functional-safety"
        },
        {
          "from": "requirements",
          "to": "power-design"
        },
        {
          "from": "datasheet",
          "to": "power-design"
        },
        {
          "from": "power-design",
          "to": "schematic-pcb"
        },
        {
          "from": "schematic-pcb",
          "to": "soldering"
        },
        {
          "from": "schematic-pcb",
          "to": "emc"
        },
        {
          "from": "measurement",
          "to": "debugging"
        },
        {
          "from": "soldering",
          "to": "debugging"
        },
        {
          "from": "simulation",
          "to": "debugging"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "emc",
          "to": "production"
        },
        {
          "from": "docs-review",
          "to": "production"
        },
        {
          "from": "functional-safety",
          "to": "production"
        },
        {
          "from": "debugging",
          "to": "production"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "measurement",
          "to": "filtering"
        },
        {
          "from": "power-design",
          "to": "power-topology"
        },
        {
          "from": "power-topology",
          "to": "simulation"
        },
        {
          "from": "simulation",
          "to": "control-basics"
        },
        {
          "from": "control-basics",
          "to": "production"
        },
        {
          "from": "debugging",
          "to": "functional-safety"
        }
      ],
      "positions": {},
      "group": "hardware"
    },
    {
      "id": "hw-test",
      "label": "硬件测试 / 验证工程师",
      "summary": "先用万用表测低压电源，记录测试条件、读数和误差。能复现实验后，再学习可靠性与功能安全验证。",
      "weights": {
        "adc": 1,
        "bootloader": 1,
        "build-system": 1,
        "c-lang": 1,
        "can": 2,
        "circuit-basics": 3,
        "code-architecture": 1,
        "code-quality": 1,
        "computer-org": 1,
        "cortex-m": 1,
        "data-processing": 2,
        "datasheet": 3,
        "debugger": 2,
        "debugging": 3,
        "dma": 1,
        "docs-review": 2,
        "emc": 2,
        "flash": 1,
        "fpga-ip": 1,
        "functional-safety": 2,
        "git": 1,
        "glossary": 1,
        "gpio": 1,
        "host-tool": 2,
        "i2c": 2,
        "interfaces": 2,
        "interrupts": 1,
        "job-prep": 2,
        "learning-path": 1,
        "linux-app": 1,
        "linux-driver": 1,
        "linux-env": 1,
        "measurement": 3,
        "memory-layout": 1,
        "motor-basics": 1,
        "motor-control": 1,
        "motor-driver": 1,
        "mqtt": 1,
        "pointers": 1,
        "position-sensing": 1,
        "power-design": 2,
        "production": 2,
        "project-ladder": 2,
        "protocol-stack": 1,
        "requirements": 2,
        "resource-map": 1,
        "role-map": 1,
        "rs485": 2,
        "rtos-basics": 1,
        "rtos-pitfalls": 1,
        "rtos-selection": 1,
        "rtos-sync": 1,
        "schematic-pcb": 2,
        "security": 1,
        "simulation": 2,
        "soldering": 2,
        "spi": 2,
        "tcpip": 1,
        "testing": 3,
        "timers": 1,
        "timing": 1,
        "uart": 2,
        "verilog": 1,
        "wireless": 1,
        "filtering": 2,
        "control-basics": 2
      },
      "nodes": [
        "circuit-basics",
        "datasheet",
        "measurement",
        "simulation",
        "schematic-pcb",
        "soldering",
        "power-design",
        "emc",
        "debugging",
        "testing",
        "data-processing",
        "filtering",
        "host-tool",
        "interfaces",
        "requirements",
        "docs-review",
        "functional-safety",
        "production",
        "project-ladder",
        "job-prep",
        "control-basics"
      ],
      "links": [
        {
          "from": "circuit-basics",
          "to": "measurement"
        },
        {
          "from": "measurement",
          "to": "testing"
        },
        {
          "from": "testing",
          "to": "data-processing"
        },
        {
          "from": "data-processing",
          "to": "host-tool"
        },
        {
          "from": "circuit-basics",
          "to": "simulation"
        },
        {
          "from": "circuit-basics",
          "to": "schematic-pcb"
        },
        {
          "from": "schematic-pcb",
          "to": "power-design"
        },
        {
          "from": "power-design",
          "to": "emc"
        },
        {
          "from": "datasheet",
          "to": "schematic-pcb"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "requirements",
          "to": "testing"
        },
        {
          "from": "testing",
          "to": "production"
        },
        {
          "from": "docs-review",
          "to": "production"
        },
        {
          "from": "measurement",
          "to": "debugging"
        },
        {
          "from": "data-processing",
          "to": "filtering"
        },
        {
          "from": "filtering",
          "to": "project-ladder"
        },
        {
          "from": "measurement",
          "to": "control-basics"
        },
        {
          "from": "schematic-pcb",
          "to": "soldering"
        },
        {
          "from": "soldering",
          "to": "debugging"
        },
        {
          "from": "interfaces",
          "to": "host-tool"
        },
        {
          "from": "testing",
          "to": "functional-safety"
        },
        {
          "from": "functional-safety",
          "to": "production"
        },
        {
          "from": "testing",
          "to": "docs-review"
        }
      ],
      "positions": {},
      "group": "hardware"
    },
    {
      "id": "robotics",
      "label": "机器人 / 无人机整机工程师",
      "summary": "先用单片机驱动模块化执行器，完成单轴往返运动。再深入电机控制和传感器融合，按需求扩展 Linux 与实时控制。",
      "weights": {
        "adc": 3,
        "advanced-algorithms": 1,
        "algorithms-overview": 2,
        "bootloader": 2,
        "build-system": 2,
        "c-lang": 3,
        "can": 2,
        "circuit-basics": 2,
        "code-architecture": 2,
        "code-quality": 1,
        "computer-org": 2,
        "data-processing": 2,
        "data-structures": 2,
        "datasheet": 2,
        "debugger": 2,
        "debugging": 3,
        "dma": 2,
        "docs-review": 2,
        "emc": 1,
        "filtering": 3,
        "flash": 2,
        "fpga-ip": 1,
        "freertos": 2,
        "functional-safety": 2,
        "git": 2,
        "glossary": 1,
        "gpio": 3,
        "host-tool": 2,
        "i2c": 3,
        "interfaces": 3,
        "interrupts": 3,
        "job-prep": 2,
        "learning-path": 1,
        "linux-app": 1,
        "linux-driver": 1,
        "linux-env": 1,
        "linux-media": 1,
        "linux-port": 1,
        "linux-realtime": 1,
        "mcu-peripherals": 3,
        "measurement": 2,
        "memory-layout": 2,
        "modular-actuator": 2,
        "motion": 2,
        "motor-basics": 3,
        "motor-control": 1,
        "motor-driver": 3,
        "mqtt": 2,
        "pid": 3,
        "pointers": 3,
        "position-sensing": 3,
        "power-design": 2,
        "production": 1,
        "project-ladder": 2,
        "protocol-stack": 2,
        "requirements": 3,
        "resource-map": 1,
        "role-map": 1,
        "rs485": 2,
        "rtos-basics": 2,
        "rtos-pitfalls": 2,
        "rtos-selection": 1,
        "rtos-sync": 2,
        "schematic-pcb": 2,
        "security": 1,
        "simulation": 2,
        "soldering": 2,
        "spi": 3,
        "tcpip": 2,
        "testing": 2,
        "timers": 3,
        "timing": 1,
        "uart": 3,
        "verilog": 1,
        "wireless": 2,
        "attitude-fusion": 2,
        "control-basics": 3,
        "canopen": 2,
        "ethercat": 2
      },
      "nodes": [
        "c-lang",
        "pointers",
        "circuit-basics",
        "datasheet",
        "mcu-peripherals",
        "interrupts",
        "interfaces",
        "motor-basics",
        "motor-driver",
        "position-sensing",
        "algorithms-overview",
        "pid",
        "filtering",
        "attitude-fusion",
        "motor-control",
        "modular-actuator",
        "rtos-basics",
        "data-processing",
        "measurement",
        "debugging",
        "requirements",
        "build-system",
        "testing",
        "project-ladder",
        "job-prep",
        "linux-app",
        "linux-realtime",
        "control-basics",
        "rtos-sync"
      ],
      "links": [
        {
          "from": "c-lang",
          "to": "pointers"
        },
        {
          "from": "c-lang",
          "to": "build-system"
        },
        {
          "from": "circuit-basics",
          "to": "motor-driver"
        },
        {
          "from": "datasheet",
          "to": "motor-driver"
        },
        {
          "from": "motor-basics",
          "to": "motor-driver"
        },
        {
          "from": "motor-basics",
          "to": "position-sensing"
        },
        {
          "from": "motor-basics",
          "to": "motor-control"
        },
        {
          "from": "pid",
          "to": "motor-control"
        },
        {
          "from": "modular-actuator",
          "to": "project-ladder"
        },
        {
          "from": "project-ladder",
          "to": "job-prep"
        },
        {
          "from": "algorithms-overview",
          "to": "filtering"
        },
        {
          "from": "data-processing",
          "to": "filtering"
        },
        {
          "from": "c-lang",
          "to": "mcu-peripherals"
        },
        {
          "from": "measurement",
          "to": "debugging"
        },
        {
          "from": "debugging",
          "to": "project-ladder"
        },
        {
          "from": "requirements",
          "to": "testing"
        },
        {
          "from": "testing",
          "to": "project-ladder"
        },
        {
          "from": "interrupts",
          "to": "rtos-basics"
        },
        {
          "from": "mcu-peripherals",
          "to": "rtos-basics"
        },
        {
          "from": "pointers",
          "to": "rtos-basics"
        },
        {
          "from": "linux-app",
          "to": "linux-realtime"
        },
        {
          "from": "position-sensing",
          "to": "filtering"
        },
        {
          "from": "filtering",
          "to": "motor-control"
        },
        {
          "from": "filtering",
          "to": "attitude-fusion"
        },
        {
          "from": "algorithms-overview",
          "to": "control-basics"
        },
        {
          "from": "control-basics",
          "to": "pid"
        },
        {
          "from": "rtos-basics",
          "to": "rtos-sync"
        },
        {
          "from": "mcu-peripherals",
          "to": "filtering"
        },
        {
          "from": "mcu-peripherals",
          "to": "motor-control"
        },
        {
          "from": "mcu-peripherals",
          "to": "interfaces"
        },
        {
          "from": "mcu-peripherals",
          "to": "interrupts"
        },
        {
          "from": "interfaces",
          "to": "modular-actuator"
        },
        {
          "from": "modular-actuator",
          "to": "linux-app"
        },
        {
          "from": "modular-actuator",
          "to": "motor-control"
        },
        {
          "from": "modular-actuator",
          "to": "testing"
        },
        {
          "from": "mcu-peripherals",
          "to": "data-processing"
        }
      ],
      "positions": {},
      "group": "system"
    }
  ],
  "starter": null,
  "canvas": {
    "width": 1840,
    "height": 1200
  },
  "bands": [
    {
      "id": "software",
      "label": "软件基础与系统",
      "subtitle": "编程地基、实时系统与嵌入式 Linux",
      "color": "#3563a8",
      "rgb": "53, 99, 168",
      "x": 40,
      "y": 40,
      "w": 1760,
      "h": 298
    },
    {
      "id": "bridge",
      "label": "软硬交界",
      "subtitle": "MCU 外设、通信协议、控制与电机",
      "color": "#b0642f",
      "rgb": "176, 100, 47",
      "x": 40,
      "y": 362,
      "w": 1760,
      "h": 346
    },
    {
      "id": "hardware",
      "label": "硬件与仪器",
      "subtitle": "电路、PCB、FPGA 与测量工具",
      "color": "#2f6f5e",
      "rgb": "47, 111, 94",
      "x": 40,
      "y": 732,
      "w": 1760,
      "h": 250
    },
    {
      "id": "career",
      "label": "工程与求职",
      "subtitle": "工程素养、项目实战与求职准备",
      "color": "#7a4e8a",
      "rgb": "122, 78, 138",
      "x": 40,
      "y": 1006,
      "w": 1760,
      "h": 154
    }
  ],
  "clusters": [
    {
      "id": "guide",
      "label": "指南与路线",
      "band": "software",
      "x": 40.0,
      "y": 90,
      "w": 280,
      "h": 136,
      "count": 3
    },
    {
      "id": "programming",
      "label": "编程与软件基础",
      "band": "software",
      "x": 336.0,
      "y": 90,
      "w": 576,
      "h": 232,
      "count": 11
    },
    {
      "id": "rtos",
      "label": "实时操作系统",
      "band": "software",
      "x": 928.0,
      "y": 90,
      "w": 280,
      "h": 184,
      "count": 5
    },
    {
      "id": "linux",
      "label": "嵌入式 Linux",
      "band": "software",
      "x": 1224.0,
      "y": 90,
      "w": 576,
      "h": 184,
      "count": 7
    },
    {
      "id": "mcu",
      "label": "MCU 与外设",
      "band": "bridge",
      "x": 40.0,
      "y": 412,
      "w": 576,
      "h": 232,
      "count": 10
    },
    {
      "id": "peripherals",
      "label": "通信接口",
      "band": "bridge",
      "x": 632.0,
      "y": 412,
      "w": 280,
      "h": 184,
      "count": 6
    },
    {
      "id": "communication",
      "label": "网络与物联网",
      "band": "bridge",
      "x": 928.0,
      "y": 412,
      "w": 280,
      "h": 232,
      "count": 7
    },
    {
      "id": "motor",
      "label": "电机与执行器",
      "band": "bridge",
      "x": 1224.0,
      "y": 412,
      "w": 280,
      "h": 184,
      "count": 5
    },
    {
      "id": "control",
      "label": "控制与算法",
      "band": "bridge",
      "x": 1520.0,
      "y": 412,
      "w": 280,
      "h": 280,
      "count": 10
    },
    {
      "id": "fpga",
      "label": "FPGA 与数字逻辑",
      "band": "hardware",
      "x": 336.0,
      "y": 782,
      "w": 280,
      "h": 136,
      "count": 4
    },
    {
      "id": "electronics",
      "label": "电路与 PCB",
      "band": "hardware",
      "x": 632.0,
      "y": 782,
      "w": 576,
      "h": 184,
      "count": 8
    },
    {
      "id": "instruments",
      "label": "仪器、工具与仿真",
      "band": "hardware",
      "x": 1224.0,
      "y": 782,
      "w": 280,
      "h": 136,
      "count": 4
    },
    {
      "id": "engineering",
      "label": "工程素养与交付",
      "band": "career",
      "x": 336.0,
      "y": 1056,
      "w": 576,
      "h": 88,
      "count": 3
    },
    {
      "id": "career",
      "label": "项目与求职",
      "band": "career",
      "x": 928.0,
      "y": 1056,
      "w": 576,
      "h": 88,
      "count": 3
    }
  ],
  "topics": [
    {
      "id": "role-map",
      "label": "岗位图谱",
      "desc": "行业里有哪些岗位、各方向要什么能力，先确定自己在找什么位置。",
      "cluster": "guide",
      "band": "software",
      "priority": "required",
      "routes": [
        "common"
      ],
      "docs": [
        "docs/00-导读/01-嵌入式岗位图谱.md"
      ],
      "x": 52.0,
      "y": 126,
      "w": 124,
      "h": 40,
      "search": "岗位图谱 行业里有哪些岗位、各方向要什么能力，先确定自己在找什么位置。 指南与路线 0.1 嵌入式岗位图谱 能说清嵌入式行业有哪些岗位、每个岗位大致做什么、自己目前最想走哪个方向。 全部（本篇即岗位地图本身） 读完本篇后，去招聘网站搜索其中 2~3 个岗位，各看 10 份 jd，把反复出现的关键词抄下来，和本篇的技能表对照。"
    },
    {
      "id": "learning-path",
      "label": "学习路线",
      "desc": "三条学习路线、方向选择、阶段划分与这份教程的正确用法。",
      "cluster": "guide",
      "band": "software",
      "priority": "required",
      "routes": [
        "common"
      ],
      "docs": [
        "docs/00-导读/02-三条路线与技能依赖.md",
        "docs/00-导读/03-怎么用这份教程.md",
        "docs/13-学习路线与项目实战/01-方向路线图.md"
      ],
      "x": 184.0,
      "y": 126,
      "w": 124,
      "h": 40,
      "search": "学习路线 三条学习路线、方向选择、阶段划分与这份教程的正确用法。 指南与路线 0.2 三条路线与技能依赖 能画出自己要走的那条路线的技能依赖链，并说清每一步的前置条件是什么。 全部（本篇决定你的阅读顺序） 把下面属于你那条路线的技能表抄到自己的笔记里，每学完一项就打个勾，并补上\"我做出了什么\"。 0.3 怎么用这份教程 学完这一篇，你应该能做什么（可自检） 全部 读完本篇后，在笔记里写下\"三个月内我要做出来的那个东西是什么\"。写不出具体的东西，就先别往下读。 13.1 方向路线图 能说清嵌入式的主要方向各自需要什么能力、自己现在处在哪个阶段、下一步该做什么 全部嵌入式岗位 读完本篇后给自己做一次定位：写出\"我在第几阶段\"\"缺口是什么\"\"接下来三个月做什么\"，三个月后再回来看这份记录"
    },
    {
      "id": "glossary",
      "label": "术语与附录",
      "desc": "查缩写、看术语解释、后记、致谢与更新记录。",
      "cluster": "guide",
      "band": "software",
      "priority": "optional",
      "routes": [
        "common"
      ],
      "docs": [
        "docs/14-附录/01-术语表.md",
        "docs/14-附录/02-后记.md",
        "docs/14-附录/03-致谢.md",
        "docs/14-附录/04-更新日志.md"
      ],
      "x": 52.0,
      "y": 174,
      "w": 124,
      "h": 40,
      "search": "术语与附录 查缩写、看术语解释、后记、致谢与更新记录。 指南与路线 14.1 术语表 读到不认识的缩写时知道去哪查，并理解这些术语在嵌入式语境下的准确含义 全部 无 14.2 后记 无 全部 无 14.3 致谢 无 全部 无 14.4 更新日志 了解这份教程的版本演进，知道最近改了什么 全部 无"
    },
    {
      "id": "c-lang",
      "label": "C 语言",
      "desc": "C 语言在嵌入式里的关键差异：指针、位操作、volatile、可重入。",
      "cluster": "programming",
      "band": "software",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/01-编程与软件基础/01-C语言（嵌入式视角）.md"
      ],
      "x": 348.0,
      "y": 126,
      "w": 178,
      "h": 40,
      "search": "c 语言 c 语言在嵌入式里的关键差异：指针、位操作、volatile、可重入。 编程与软件基础 1.1 c 语言（嵌入式视角） 能说清 c 语言里哪些特性在嵌入式里是危险源、哪些是必需工具，能报出每个变量住在哪个段，并能写出不依赖动态内存、不越界、可重入的嵌入式代码 全部嵌入式软件岗位 拿一段你写过的 c 代码，逐行找出所有指针解引用、数组下标、类型转换，检查每一处是否有越界或未定义行为的可能；再把工程编译一次，打开 map 文件，找出 .text、.data、.bss 各占了多少字节"
    },
    {
      "id": "pointers",
      "label": "指针与内存",
      "desc": "指针、多级指针、函数指针与回调用法——嵌入式代码的基本功。",
      "cluster": "programming",
      "band": "software",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/01-编程与软件基础/01-C语言（嵌入式视角）.md"
      ],
      "x": 534.0,
      "y": 126,
      "w": 178,
      "h": 40,
      "search": "指针与内存 指针、多级指针、函数指针与回调用法——嵌入式代码的基本功。 编程与软件基础 1.1 c 语言（嵌入式视角） 能说清 c 语言里哪些特性在嵌入式里是危险源、哪些是必需工具，能报出每个变量住在哪个段，并能写出不依赖动态内存、不越界、可重入的嵌入式代码 全部嵌入式软件岗位 拿一段你写过的 c 代码，逐行找出所有指针解引用、数组下标、类型转换，检查每一处是否有越界或未定义行为的可能；再把工程编译一次，打开 map 文件，找出 .text、.data、.bss 各占了多少字节"
    },
    {
      "id": "memory-layout",
      "label": "内存布局",
      "desc": ".text/.data/.bss、栈与堆、对齐与大小端，变量到底住在哪。",
      "cluster": "programming",
      "band": "software",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/01-编程与软件基础/01-C语言（嵌入式视角）.md",
        "docs/03-嵌入式软件工程/02-构建系统与工具链.md"
      ],
      "x": 720.0,
      "y": 126,
      "w": 178,
      "h": 40,
      "search": "内存布局 .text/.data/.bss、栈与堆、对齐与大小端，变量到底住在哪。 编程与软件基础 1.1 c 语言（嵌入式视角） 能说清 c 语言里哪些特性在嵌入式里是危险源、哪些是必需工具，能报出每个变量住在哪个段，并能写出不依赖动态内存、不越界、可重入的嵌入式代码 全部嵌入式软件岗位 拿一段你写过的 c 代码，逐行找出所有指针解引用、数组下标、类型转换，检查每一处是否有越界或未定义行为的可能；再把工程编译一次，打开 map 文件，找出 .text、.data、.bss 各占了多少字节 3.2 构建系统与工具链 能看懂 makefile 和 cmakelists，能脱离 ide 用命令行编译你的工程，并说清交叉工具链的组成 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 嵌入式 linux 工程师 · 汽车电子工程师 把你手上任意一个 ide 工程改造成命令行编译（写一个能用的 makefile），并在 vs code 里配置出一键编译加烧录"
    },
    {
      "id": "data-structures",
      "label": "数据结构与算法",
      "desc": "环形缓冲区、队列、栈、静态节点池与查找表的工程用途。",
      "cluster": "programming",
      "band": "software",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/01-编程与软件基础/02-数据结构与算法.md"
      ],
      "x": 348.0,
      "y": 174,
      "w": 178,
      "h": 40,
      "search": "数据结构与算法 环形缓冲区、队列、栈、静态节点池与查找表的工程用途。 编程与软件基础 1.2 数据结构与算法 能说出环形缓冲区、队列、栈、静态节点池链表、查找表各自解决什么工程问题，并知道它们在本教程哪几篇里展开 全部嵌入式软件岗位 用二十行代码写出环形缓冲区的读写、判空、判满、剩余长度几个函数，自己写个测试函数灌数据验证一遍；等读到 2.3 通用外设 时，再把它接到你的串口接收上"
    },
    {
      "id": "computer-org",
      "label": "计算机组成与操作系统",
      "desc": "总线、中断、调度、同步与死锁，理解程序从源码到运行发生了什么。",
      "cluster": "programming",
      "band": "software",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/01-编程与软件基础/03-计算机组成与操作系统原理.md"
      ],
      "x": 534.0,
      "y": 174,
      "w": 178,
      "h": 40,
      "search": "计算机组成与操作系统 总线、中断、调度、同步与死锁，理解程序从源码到运行发生了什么。 编程与软件基础 1.3 计算机组成与操作系统原理 能说出总线、中断、调度、同步、死锁各自解决什么问题、在哪些现象里会撞上，并知道本教程哪几篇是它们的具体落点 全部嵌入式软件岗位 在 pc 上写一个小程序，开两个线程（或两个进程共享内存）各自把一个共享计数器加一千万次，看结果比两千万少了多少；再加上锁重跑一遍，对比两次的差异"
    },
    {
      "id": "git",
      "label": "Git 与代码托管",
      "desc": "Git 核心操作、分支协作与 GitHub/Gitee 托管。",
      "cluster": "programming",
      "band": "software",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/03-嵌入式软件工程/03-Git与代码托管.md"
      ],
      "x": 720.0,
      "y": 174,
      "w": 178,
      "h": 40,
      "search": "git 与代码托管 git 核心操作、分支协作与 github/gitee 托管。 编程与软件基础 3.3 git 与代码托管 能用 git 管理你的嵌入式工程，能处理合并冲突，能写出让人看得懂的提交记录，并在代码托管平台上维护一个像样的项目主页 全部嵌入式软件岗位（git 是企业默认要求，不是加分项） 把你以前的项目（哪怕是一个点灯工程）用 git 管理起来，写一份完整的 readme，推到 github 或 gitee 上"
    },
    {
      "id": "build-system",
      "label": "构建与工具链",
      "desc": "编译链接流程、交叉工具链、Make/CMake 与链接脚本。",
      "cluster": "programming",
      "band": "software",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/03-嵌入式软件工程/02-构建系统与工具链.md"
      ],
      "x": 348.0,
      "y": 222,
      "w": 178,
      "h": 40,
      "search": "构建与工具链 编译链接流程、交叉工具链、make/cmake 与链接脚本。 编程与软件基础 3.2 构建系统与工具链 能看懂 makefile 和 cmakelists，能脱离 ide 用命令行编译你的工程，并说清交叉工具链的组成 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 嵌入式 linux 工程师 · 汽车电子工程师 把你手上任意一个 ide 工程改造成命令行编译（写一个能用的 makefile），并在 vs code 里配置出一键编译加烧录"
    },
    {
      "id": "code-architecture",
      "label": "代码架构与分层",
      "desc": "应用/设备/驱动/硬件分层、接口边界与状态机组织复杂逻辑。",
      "cluster": "programming",
      "band": "software",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/03-嵌入式软件工程/01-代码架构与分层设计.md"
      ],
      "x": 534.0,
      "y": 222,
      "w": 178,
      "h": 40,
      "search": "代码架构与分层 应用/设备/驱动/硬件分层、接口边界与状态机组织复杂逻辑。 编程与软件基础 3.1 代码架构与分层设计 能把一个几百行的 main 函数拆成有层次的模块，能用状态机组织复杂流程，并为自己的工程定义出清晰的接口边界 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 汽车电子工程师 · 医疗设备软件工程师 翻出你以前写的\"所有代码都在 main.c 里\"的工程，按本篇的分层思路重构一遍，体会改一个功能需要动几个文件的变化"
    },
    {
      "id": "code-quality",
      "label": "代码规范与静态分析",
      "desc": "命名风格、注释、MISRA C 与静态分析工具。",
      "cluster": "programming",
      "band": "software",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/03-嵌入式软件工程/04-代码规范与静态分析.md"
      ],
      "x": 720.0,
      "y": 222,
      "w": 178,
      "h": 40,
      "search": "代码规范与静态分析 命名风格、注释、misra c 与静态分析工具。 编程与软件基础 3.4 代码规范与静态分析 能按一套明确的规范写代码，会用静态分析工具在编译前发现问题，并理解 misra 这类规范为什么存在 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 汽车电子工程师 · 医疗设备软件工程师 把你的工程跑一遍编译器的最高警告等级（-wall -wextra），把所有警告清零——这一步通常能挖出好几个潜在 bug"
    },
    {
      "id": "debugging",
      "label": "调试方法论",
      "desc": "从现象到根因的调试方法：HardFault、栈溢出、偶发死机怎么查。",
      "cluster": "programming",
      "band": "software",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/03-嵌入式软件工程/06-调试方法论.md"
      ],
      "x": 348.0,
      "y": 270,
      "w": 178,
      "h": 40,
      "search": "调试方法论 从现象到根因的调试方法：hardfault、栈溢出、偶发死机怎么查。 编程与软件基础 3.6 调试方法论 遇到死机、跑飞、偶发异常时，能有条理地收集证据、定位到根因，而不是靠改代码反复试探 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 故意写一段会触发 hardfault 的代码（比如解引用空指针），然后用调试器定位到出错的那一行，并读出压栈的寄存器值"
    },
    {
      "id": "testing",
      "label": "测试与验证",
      "desc": "单元测试、硬件在环与验证思路，让功能可重复验证。",
      "cluster": "programming",
      "band": "software",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/03-嵌入式软件工程/05-测试与验证.md"
      ],
      "x": 534.0,
      "y": 270,
      "w": 178,
      "h": 40,
      "search": "测试与验证 单元测试、硬件在环与验证思路，让功能可重复验证。 编程与软件基础 3.5 测试与验证 能为嵌入式项目设计出可执行的测试方案，知道哪些能自动化、哪些必须上硬件测，并能把测试变成日常习惯而不是交付前的一次运动 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 汽车电子工程师 · 医疗设备软件工程师 给你的一个算法模块（比如 pid 或滤波器）写一套能在 pc 上跑的单元测试，覆盖正常值、边界值和异常输入"
    },
    {
      "id": "mcu-selection",
      "label": "单片机选型",
      "desc": "STM32/ESP32/Arduino/国产 MCU 怎么选，第一块板买什么。",
      "cluster": "mcu",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/02-MCU与体系结构/01-单片机平台选型.md"
      ],
      "x": 52.0,
      "y": 448,
      "w": 178,
      "h": 40,
      "search": "单片机选型 stm32/esp32/arduino/国产 mcu 怎么选，第一块板买什么。 mcu 与外设 2.1 单片机平台选型 能说清主流单片机平台各自的定位与取舍，知道国产 mcu 替代的边界在哪里，并能为自己要做的项目选出合适的平台 全部嵌入式软件岗位（选型判断是嵌入式工程师的通用能力，不是某一类岗位专属） 拿你手上或打算买的一块板子，对照本篇的选型维度（内核、主频、flash/ram、外设、封装、生态、供货）逐项查一遍数据手册，看看它适合做什么、不适合做什么"
    },
    {
      "id": "cortex-m",
      "label": "Cortex-M 内核与启动",
      "desc": "Cortex-M 寄存器模型、异常与中断、复位启动到 main 的完整过程。",
      "cluster": "mcu",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/02-MCU与体系结构/02-Cortex-M内核与启动流程.md"
      ],
      "x": 238.0,
      "y": 448,
      "w": 178,
      "h": 40,
      "search": "cortex-m 内核与启动 cortex-m 寄存器模型、异常与中断、复位启动到 main 的完整过程。 mcu 与外设 2.2 cortex-m 内核与启动流程 能说清 cortex-m 内核的特权级别、异常模型与内存映射，并能独立分析一次上电启动到 main 的完整过程 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 打开一份厂商启动文件（startup_xxx.s），逐行读一遍，标出栈指针在哪里被设置、.data 在哪里被搬运、中断向量表的前 16 项分别是什么"
    },
    {
      "id": "mcu-peripherals",
      "label": "MCU 通用外设基础",
      "desc": "按项目学习 GPIO、定时器（TIM）、PWM、ADC 采样和 DMA 数据传输。",
      "cluster": "mcu",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/02-MCU与体系结构/03-通用外设.md"
      ],
      "x": 424.0,
      "y": 448,
      "w": 178,
      "h": 40,
      "search": "mcu 通用外设基础 按项目学习 gpio、定时器（tim）、pwm、adc 采样和 dma 数据传输。 mcu 与外设 2.3 通用外设 能独立配置 gpio、定时器、adc、dma、串口等常用外设，并能根据需求判断该用哪个外设、该怎么配置 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 用同一个定时器分别实现三个功能——精确定时中断、pwm 输出、输入捕获测频率，体会\"一个外设的多种用法\""
    },
    {
      "id": "gpio",
      "label": "GPIO",
      "desc": "GPIO 输入输出、上下拉与复用配置，以及最常见的接线坑。",
      "cluster": "mcu",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/02-MCU与体系结构/03-通用外设.md"
      ],
      "x": 52.0,
      "y": 496,
      "w": 178,
      "h": 40,
      "search": "gpio gpio 输入输出、上下拉与复用配置，以及最常见的接线坑。 mcu 与外设 2.3 通用外设 能独立配置 gpio、定时器、adc、dma、串口等常用外设，并能根据需求判断该用哪个外设、该怎么配置 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 用同一个定时器分别实现三个功能——精确定时中断、pwm 输出、输入捕获测频率，体会\"一个外设的多种用法\""
    },
    {
      "id": "interrupts",
      "label": "中断与低功耗",
      "desc": "NVIC 优先级、抢占嵌套、中断服务函数禁忌与低功耗模式。",
      "cluster": "mcu",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/02-MCU与体系结构/04-中断系统与低功耗.md"
      ],
      "x": 238.0,
      "y": 496,
      "w": 178,
      "h": 40,
      "search": "中断与低功耗 nvic 优先级、抢占嵌套、中断服务函数禁忌与低功耗模式。 mcu 与外设 2.4 中断系统与低功耗 能正确设计中断服务函数、判断哪些代码必须放进中断哪些必须移出，并能为电池供电设备做出一套可行的低功耗方案 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 物联网工程师 · 电机控制工程师 写一个按键中断，分别在中断里和主循环里处理消抖与业务逻辑，用示波器或翻转引脚对比两者的实时性与 cpu 占用差异"
    },
    {
      "id": "dma",
      "label": "DMA",
      "desc": "DMA 搬运数据、减少 CPU 占用，以及和中断/外设的配合。",
      "cluster": "mcu",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/02-MCU与体系结构/03-通用外设.md",
        "docs/02-MCU与体系结构/04-中断系统与低功耗.md"
      ],
      "x": 424.0,
      "y": 496,
      "w": 178,
      "h": 40,
      "search": "dma dma 搬运数据、减少 cpu 占用，以及和中断/外设的配合。 mcu 与外设 2.3 通用外设 能独立配置 gpio、定时器、adc、dma、串口等常用外设，并能根据需求判断该用哪个外设、该怎么配置 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 用同一个定时器分别实现三个功能——精确定时中断、pwm 输出、输入捕获测频率，体会\"一个外设的多种用法\" 2.4 中断系统与低功耗 能正确设计中断服务函数、判断哪些代码必须放进中断哪些必须移出，并能为电池供电设备做出一套可行的低功耗方案 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 物联网工程师 · 电机控制工程师 写一个按键中断，分别在中断里和主循环里处理消抖与业务逻辑，用示波器或翻转引脚对比两者的实时性与 cpu 占用差异"
    },
    {
      "id": "timers",
      "label": "定时器与 PWM",
      "desc": "定时器、计数、PWM 输出与输入捕获。",
      "cluster": "mcu",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/02-MCU与体系结构/03-通用外设.md"
      ],
      "x": 52.0,
      "y": 544,
      "w": 178,
      "h": 40,
      "search": "定时器与 pwm 定时器、计数、pwm 输出与输入捕获。 mcu 与外设 2.3 通用外设 能独立配置 gpio、定时器、adc、dma、串口等常用外设，并能根据需求判断该用哪个外设、该怎么配置 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 用同一个定时器分别实现三个功能——精确定时中断、pwm 输出、输入捕获测频率，体会\"一个外设的多种用法\""
    },
    {
      "id": "adc",
      "label": "ADC 与模拟采样",
      "desc": "ADC 采样、参考电压、滤波与采样时序。",
      "cluster": "mcu",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/02-MCU与体系结构/03-通用外设.md"
      ],
      "x": 238.0,
      "y": 544,
      "w": 178,
      "h": 40,
      "search": "adc 与模拟采样 adc 采样、参考电压、滤波与采样时序。 mcu 与外设 2.3 通用外设 能独立配置 gpio、定时器、adc、dma、串口等常用外设，并能根据需求判断该用哪个外设、该怎么配置 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 用同一个定时器分别实现三个功能——精确定时中断、pwm 输出、输入捕获测频率，体会\"一个外设的多种用法\""
    },
    {
      "id": "flash",
      "label": "Flash 与参数存储",
      "desc": "Flash 读写擦除约束、参数保存与磨损均衡。",
      "cluster": "mcu",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/02-MCU与体系结构/05-Flash存储与参数管理.md"
      ],
      "x": 424.0,
      "y": 544,
      "w": 178,
      "h": 40,
      "search": "flash 与参数存储 flash 读写擦除约束、参数保存与磨损均衡。 mcu 与外设 2.5 flash 存储与参数管理 能设计一套掉电安全、寿命可控的参数存储方案，并说清 flash 读写擦的约束和磨损均衡的基本做法 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 物联网工程师 · 汽车电子工程师 给你的项目做一个配置参数存储模块：支持写入、读取、恢复出厂设置，能通过串口修改参数，并且拔电重启后参数不丢"
    },
    {
      "id": "bootloader",
      "label": "Bootloader 与 OTA",
      "desc": "Bootloader、IAP/OTA 升级与固件校验回滚。",
      "cluster": "mcu",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/03-嵌入式软件工程/07-Bootloader与OTA升级.md"
      ],
      "x": 52.0,
      "y": 592,
      "w": 178,
      "h": 40,
      "search": "bootloader 与 ota bootloader、iap/ota 升级与固件校验回滚。 mcu 与外设 3.7 bootloader 与 ota 升级 能给自己的项目设计一套分区方案，做出一个可用的 bootloader，并说清双区备份、升级失败回滚、掉电保护分别解决了什么问题 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 物联网工程师 · 汽车电子工程师 在一块你熟悉的最小系统板上实现一个最小可用的 bootloader：上电先跑 bootloader，通过串口接收新固件写入 app 区，写完跳过去运行。不要求任何花哨功能，能跳转起来就算成功"
    },
    {
      "id": "interfaces",
      "label": "常用通信接口与总线",
      "desc": "按项目选择 UART/USART、I²C（IIC）、SPI、CAN 等通信接口与总线，了解 RS-485 收发器和接线。",
      "cluster": "peripherals",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/01-总线协议.md"
      ],
      "x": 644.0,
      "y": 448,
      "w": 124,
      "h": 40,
      "search": "常用通信接口与总线 按项目选择 uart/usart、i²c（iic）、spi、can 等通信接口与总线，了解 rs-485 收发器和接线。 通信接口 7.1 总线协议 能说清 uart、i2c、spi、can、rs-485 的物理层与协议层差异，拿到一个新器件时能判断该用哪种总线、怎么接、怎么配 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 · 物联网工程师 用逻辑分析仪分别抓一次 i2c 和 spi 的通信波形，对照数据手册的时序图逐段确认——这是掌握总线最快的路径"
    },
    {
      "id": "uart",
      "label": "UART",
      "desc": "UART 帧格式、波特率、收发与常见通信故障。",
      "cluster": "peripherals",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/01-总线协议.md"
      ],
      "x": 776.0,
      "y": 448,
      "w": 124,
      "h": 40,
      "search": "uart uart 帧格式、波特率、收发与常见通信故障。 通信接口 7.1 总线协议 能说清 uart、i2c、spi、can、rs-485 的物理层与协议层差异，拿到一个新器件时能判断该用哪种总线、怎么接、怎么配 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 · 物联网工程师 用逻辑分析仪分别抓一次 i2c 和 spi 的通信波形，对照数据手册的时序图逐段确认——这是掌握总线最快的路径"
    },
    {
      "id": "i2c",
      "label": "I2C",
      "desc": "I2C 时序、应答、地址冲突与总线调试。",
      "cluster": "peripherals",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/01-总线协议.md"
      ],
      "x": 644.0,
      "y": 496,
      "w": 124,
      "h": 40,
      "search": "i2c i2c 时序、应答、地址冲突与总线调试。 通信接口 7.1 总线协议 能说清 uart、i2c、spi、can、rs-485 的物理层与协议层差异，拿到一个新器件时能判断该用哪种总线、怎么接、怎么配 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 · 物联网工程师 用逻辑分析仪分别抓一次 i2c 和 spi 的通信波形，对照数据手册的时序图逐段确认——这是掌握总线最快的路径"
    },
    {
      "id": "spi",
      "label": "SPI",
      "desc": "SPI 模式、片选与时序，连接传感器/Flash/屏幕。",
      "cluster": "peripherals",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/01-总线协议.md"
      ],
      "x": 776.0,
      "y": 496,
      "w": 124,
      "h": 40,
      "search": "spi spi 模式、片选与时序，连接传感器/flash/屏幕。 通信接口 7.1 总线协议 能说清 uart、i2c、spi、can、rs-485 的物理层与协议层差异，拿到一个新器件时能判断该用哪种总线、怎么接、怎么配 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 · 物联网工程师 用逻辑分析仪分别抓一次 i2c 和 spi 的通信波形，对照数据手册的时序图逐段确认——这是掌握总线最快的路径"
    },
    {
      "id": "can",
      "label": "CAN 与 CAN FD",
      "desc": "CAN 与 CAN FD 帧格式、仲裁、滤波器与汽车/工业应用。",
      "cluster": "peripherals",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/01-总线协议.md"
      ],
      "x": 644.0,
      "y": 544,
      "w": 124,
      "h": 40,
      "search": "can 与 can fd can 与 can fd 帧格式、仲裁、滤波器与汽车/工业应用。 通信接口 7.1 总线协议 能说清 uart、i2c、spi、can、rs-485 的物理层与协议层差异，拿到一个新器件时能判断该用哪种总线、怎么接、怎么配 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 · 物联网工程师 用逻辑分析仪分别抓一次 i2c 和 spi 的通信波形，对照数据手册的时序图逐段确认——这是掌握总线最快的路径"
    },
    {
      "id": "rs485",
      "label": "RS-485 与 Modbus",
      "desc": "RS-485 物理层与 Modbus RTU 主从通信。",
      "cluster": "peripherals",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/01-总线协议.md",
        "docs/07-通信与物联网/02-网络与应用层协议.md"
      ],
      "x": 776.0,
      "y": 544,
      "w": 124,
      "h": 40,
      "search": "rs-485 与 modbus rs-485 物理层与 modbus rtu 主从通信。 通信接口 7.1 总线协议 能说清 uart、i2c、spi、can、rs-485 的物理层与协议层差异，拿到一个新器件时能判断该用哪种总线、怎么接、怎么配 嵌入式软件工程师 · mcu 驱动/bsp 工程师 · 电机控制工程师 · 汽车电子工程师 · 物联网工程师 用逻辑分析仪分别抓一次 i2c 和 spi 的通信波形，对照数据手册的时序图逐段确认——这是掌握总线最快的路径 7.2 网络与应用层协议 能说清 tcp/ip 分层和常用应用层协议的差异，能根据项目需求在 mqtt / http / coap / modbus tcp 之间做出选择 物联网工程师 · 通信与物联网工程师 · 汽车电子工程师 · 边缘网关工程师 用一块联网的开发板，把同一份传感器数据分别通过 http 和 mqtt 发出去，对比代码复杂度、流量和实时性"
    },
    {
      "id": "canopen",
      "label": "CANopen",
      "desc": "建立在 CAN 之上的工业应用层协议：对象字典、PDO/SDO、NMT 与设备互操作。",
      "cluster": "communication",
      "band": "bridge",
      "priority": "optional",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/02-网络与应用层协议.md"
      ],
      "x": 940.0,
      "y": 448,
      "w": 124,
      "h": 40,
      "search": "canopen 建立在 can 之上的工业应用层协议：对象字典、pdo/sdo、nmt 与设备互操作。 网络与物联网 7.2 网络与应用层协议 能说清 tcp/ip 分层和常用应用层协议的差异，能根据项目需求在 mqtt / http / coap / modbus tcp 之间做出选择 物联网工程师 · 通信与物联网工程师 · 汽车电子工程师 · 边缘网关工程师 用一块联网的开发板，把同一份传感器数据分别通过 http 和 mqtt 发出去，对比代码复杂度、流量和实时性"
    },
    {
      "id": "ethercat",
      "label": "EtherCAT",
      "desc": "面向工业实时控制的以太网现场总线，关注主从通信、分布式时钟与运动控制应用。",
      "cluster": "communication",
      "band": "bridge",
      "priority": "optional",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/02-网络与应用层协议.md"
      ],
      "x": 1072.0,
      "y": 448,
      "w": 124,
      "h": 40,
      "search": "ethercat 面向工业实时控制的以太网现场总线，关注主从通信、分布式时钟与运动控制应用。 网络与物联网 7.2 网络与应用层协议 能说清 tcp/ip 分层和常用应用层协议的差异，能根据项目需求在 mqtt / http / coap / modbus tcp 之间做出选择 物联网工程师 · 通信与物联网工程师 · 汽车电子工程师 · 边缘网关工程师 用一块联网的开发板，把同一份传感器数据分别通过 http 和 mqtt 发出去，对比代码复杂度、流量和实时性"
    },
    {
      "id": "tcpip",
      "label": "TCP/IP 与 Socket",
      "desc": "TCP/IP 分层、Socket 编程与常见网络问题。",
      "cluster": "communication",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/02-网络与应用层协议.md"
      ],
      "x": 940.0,
      "y": 496,
      "w": 124,
      "h": 40,
      "search": "tcp/ip 与 socket tcp/ip 分层、socket 编程与常见网络问题。 网络与物联网 7.2 网络与应用层协议 能说清 tcp/ip 分层和常用应用层协议的差异，能根据项目需求在 mqtt / http / coap / modbus tcp 之间做出选择 物联网工程师 · 通信与物联网工程师 · 汽车电子工程师 · 边缘网关工程师 用一块联网的开发板，把同一份传感器数据分别通过 http 和 mqtt 发出去，对比代码复杂度、流量和实时性"
    },
    {
      "id": "wireless",
      "label": "无线通信",
      "desc": "WiFi、BLE、Zigbee、LoRa、NB-IoT 的特点与选型。",
      "cluster": "communication",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/03-无线通信模块.md"
      ],
      "x": 1072.0,
      "y": 496,
      "w": 124,
      "h": 40,
      "search": "无线通信 wifi、ble、zigbee、lora、nb-iot 的特点与选型。 网络与物联网 7.3 无线通信模块 能根据项目的距离、带宽、功耗、成本需求选出合适的无线方案，并说清 at 指令开发模式的全部流程和常见故障 物联网工程师 · 嵌入式软件工程师 · 通信与物联网工程师 · 消费电子工程师 用一块 esp32 或一个 wifi 模组，实现设备上电自动连网、断线自动重连、定时上报数据到服务器——\"能自动重连\"才算完成"
    },
    {
      "id": "mqtt",
      "label": "MQTT 与云平台",
      "desc": "MQTT/HTTP/WebSocket 等应用层协议与云平台接入。",
      "cluster": "communication",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/02-网络与应用层协议.md",
        "docs/07-通信与物联网/04-云平台接入.md"
      ],
      "x": 940.0,
      "y": 544,
      "w": 124,
      "h": 40,
      "search": "mqtt 与云平台 mqtt/http/websocket 等应用层协议与云平台接入。 网络与物联网 7.2 网络与应用层协议 能说清 tcp/ip 分层和常用应用层协议的差异，能根据项目需求在 mqtt / http / coap / modbus tcp 之间做出选择 物联网工程师 · 通信与物联网工程师 · 汽车电子工程师 · 边缘网关工程师 用一块联网的开发板，把同一份传感器数据分别通过 http 和 mqtt 发出去，对比代码复杂度、流量和实时性 7.4 云平台接入 能独立把一台设备接入云平台，实现数据上报、命令下发、设备在线状态管理，并能说清设备端需要做哪些可靠性设计 物联网工程师 · 通信与物联网工程师 · 嵌入式软件工程师 · 边缘网关工程师 用一个 esp32 或 4g 模组，把温湿度数据通过 mqtt 上报到一个云平台（阿里云 iot、onenet、emqx 自建都行），并在平台上做出一条能自动重连、离线可缓存的数据曲线"
    },
    {
      "id": "security",
      "label": "安全与加密",
      "desc": "嵌入式安全威胁、加密认证与安全启动基础。",
      "cluster": "communication",
      "band": "bridge",
      "priority": "optional",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/05-安全与加密.md"
      ],
      "x": 1072.0,
      "y": 544,
      "w": 124,
      "h": 40,
      "search": "安全与加密 嵌入式安全威胁、加密认证与安全启动基础。 网络与物联网 7.5 安全与加密 能识别嵌入式产品的主要安全风险，知道哈希、对称加密、非对称加密、签名各自解决什么问题，并能为一台设备设计出基本的安全方案 物联网工程师 · 汽车电子工程师 · 通信与物联网工程师 · 嵌入式软件工程师 给你的设备加上两条最基础的安全措施——固件带 crc + 签名校验才允许升级，以及设备与服务器之间用 tls 通信，然后思考\"这样真的够安全吗\""
    },
    {
      "id": "protocol-stack",
      "label": "协议栈与中间件",
      "desc": "协议栈与中间件怎么组织，CANopen/UDS/AUTOSAR 简介。",
      "cluster": "communication",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/07-通信与物联网/06-协议栈与中间件.md"
      ],
      "x": 940.0,
      "y": 592,
      "w": 124,
      "h": 40,
      "search": "协议栈与中间件 协议栈与中间件怎么组织，canopen/uds/autosar 简介。 网络与物联网 7.6 协议栈与中间件 知道哪些轮子不该自己造、该用哪个现成协议栈，并能判断引入一个中间件会带来多少 ram/flash/复杂度成本 物联网工程师 · 通信与物联网工程师 · 嵌入式 linux 应用工程师 · 嵌入式软件工程师 在单片机上移植 lwip 或 freertos-plus-tcp，跑通一个 tcp echo 服务，并记录它占用了多少 ram 和 flash"
    },
    {
      "id": "rtos-basics",
      "label": "RTOS 基础与实践",
      "desc": "理解任务调度、同步互斥和通信，结合 FreeRTOS 等系统按项目实践。",
      "cluster": "rtos",
      "band": "software",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/04-实时操作系统/01-RTOS概述与裸机局限.md",
        "docs/04-实时操作系统/02-FreeRTOS.md"
      ],
      "x": 940.0,
      "y": 126,
      "w": 124,
      "h": 40,
      "search": "rtos 基础与实践 理解任务调度、同步互斥和通信，结合 freertos 等系统按项目实践。 实时操作系统 4.1 rtos 概述与裸机局限 能判断一个项目该用裸机还是 rtos，能说清 rtos 到底解决了什么问题、又带来了什么代价 嵌入式软件工程师 · 电机控制工程师 · 物联网工程师 · 汽车电子工程师 把同一个功能（按键 + 串口收发 + 定时闪灯）分别用裸机前后台和 freertos 写一遍，对比代码结构和可维护性 4.2 freertos 能独立用 freertos 搭起一个多任务工程，正确使用任务、队列、信号量、互斥锁，并能说清每种的适用场景 嵌入式软件工程师 · 电机控制工程师 · 物联网工程师 · 汽车电子工程师 用 freertos 写一个三任务系统——一个任务采集 adc、一个任务做数据处理、一个任务通过串口上报，三者之间用队列传递数据"
    },
    {
      "id": "freertos",
      "label": "FreeRTOS",
      "desc": "FreeRTOS 任务、调度、信号量、队列、事件组与内存方案。",
      "cluster": "rtos",
      "band": "software",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/04-实时操作系统/02-FreeRTOS.md"
      ],
      "x": 1072.0,
      "y": 126,
      "w": 124,
      "h": 40,
      "search": "freertos freertos 任务、调度、信号量、队列、事件组与内存方案。 实时操作系统 4.2 freertos 能独立用 freertos 搭起一个多任务工程，正确使用任务、队列、信号量、互斥锁，并能说清每种的适用场景 嵌入式软件工程师 · 电机控制工程师 · 物联网工程师 · 汽车电子工程师 用 freertos 写一个三任务系统——一个任务采集 adc、一个任务做数据处理、一个任务通过串口上报，三者之间用队列传递数据"
    },
    {
      "id": "rtos-sync",
      "label": "任务同步与通信",
      "desc": "任务间同步、互斥量、优先级继承与通信机制。",
      "cluster": "rtos",
      "band": "software",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/04-实时操作系统/02-FreeRTOS.md",
        "docs/04-实时操作系统/04-RTOS常见问题.md"
      ],
      "x": 940.0,
      "y": 174,
      "w": 124,
      "h": 40,
      "search": "任务同步与通信 任务间同步、互斥量、优先级继承与通信机制。 实时操作系统 4.2 freertos 能独立用 freertos 搭起一个多任务工程，正确使用任务、队列、信号量、互斥锁，并能说清每种的适用场景 嵌入式软件工程师 · 电机控制工程师 · 物联网工程师 · 汽车电子工程师 用 freertos 写一个三任务系统——一个任务采集 adc、一个任务做数据处理、一个任务通过串口上报，三者之间用队列传递数据 4.4 rtos 常见问题 遇到任务卡死、系统跑飞、变量被莫名篡改时，能系统性地定位是调度、同步还是内存的问题 嵌入式软件工程师 · 电机控制工程师 · 物联网工程师 · 汽车电子工程师 故意在一个任务里制造死锁（两个任务各拿一把锁再去申请对方的锁），用调试器观察现象，然后用超时机制修复它"
    },
    {
      "id": "rtos-pitfalls",
      "label": "RTOS 常见问题",
      "desc": "优先级反转、死锁、栈溢出与 FromISR 常见错误。",
      "cluster": "rtos",
      "band": "software",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/04-实时操作系统/04-RTOS常见问题.md"
      ],
      "x": 1072.0,
      "y": 174,
      "w": 124,
      "h": 40,
      "search": "rtos 常见问题 优先级反转、死锁、栈溢出与 fromisr 常见错误。 实时操作系统 4.4 rtos 常见问题 遇到任务卡死、系统跑飞、变量被莫名篡改时，能系统性地定位是调度、同步还是内存的问题 嵌入式软件工程师 · 电机控制工程师 · 物联网工程师 · 汽车电子工程师 故意在一个任务里制造死锁（两个任务各拿一把锁再去申请对方的锁），用调试器观察现象，然后用超时机制修复它"
    },
    {
      "id": "rtos-selection",
      "label": "RT-Thread 与其他 RTOS",
      "desc": "RT-Thread、Zephyr、uC/OS 等 RTOS 的特点与选型。",
      "cluster": "rtos",
      "band": "software",
      "priority": "optional",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/04-实时操作系统/03-RT-Thread与其他RTOS.md"
      ],
      "x": 940.0,
      "y": 222,
      "w": 124,
      "h": 40,
      "search": "rt-thread 与其他 rtos rt-thread、zephyr、uc/os 等 rtos 的特点与选型。 实时操作系统 4.3 rt-thread 与其他 rtos 了解主流 rtos 的定位差异，能根据项目需求（国产化、生态、许可证、资源）做出选择 嵌入式软件工程师 · 物联网工程师 · 国产芯片方案工程师 · 汽车电子工程师 在 rt-thread 上跑一次官方的 finsh 命令行，通过串口输入命令查看任务状态和内存占用，体会\"带 shell 的 rtos\"和 freertos 的体验差异"
    },
    {
      "id": "algorithms-overview",
      "label": "算法总览",
      "desc": "控制、滤波、规划、运动学与数据处理八大类算法全景。",
      "cluster": "control",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/05-控制与算法/01-常见算法总览.md"
      ],
      "x": 1532.0,
      "y": 448,
      "w": 124,
      "h": 40,
      "search": "算法总览 控制、滤波、规划、运动学与数据处理八大类算法全景。 控制与算法 5.1 常见算法总览 知道嵌入式项目里会用到哪几类算法、各自解决什么问题，遇到具体问题时能判断该往哪个方向找答案 电机控制工程师 · 嵌入式软件工程师 · 机器人工程师 · 无人机工程师 翻一遍自己做过的项目，把用到过的算法按本篇的分类表归一下类，找出自己完全空白的类别"
    },
    {
      "id": "control-basics",
      "label": "自动控制基础",
      "desc": "从风扇调速理解反馈、阶跃响应、传递函数、相位裕度和采样延迟。",
      "cluster": "control",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/05-控制与算法/08-自动控制基础.md"
      ],
      "x": 1664.0,
      "y": 448,
      "w": 124,
      "h": 40,
      "search": "自动控制基础 从风扇调速理解反馈、阶跃响应、传递函数、相位裕度和采样延迟。 控制与算法 5.8 自动控制基础 能画出反馈路径，区分跟踪误差与负载扰动，从曲线判断响应速度、超调和稳态误差。 各岗位共用。电机、机器人、数字电源和电源硬件方向继续学建模与稳定性。 用表格模拟风扇调速，比较固定输出、负反馈和延迟反馈。"
    },
    {
      "id": "digital-power",
      "label": "数字电源控制",
      "desc": "Buck 建模、双环 PI、同步采样与保护。",
      "cluster": "control",
      "band": "bridge",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/05-控制与算法/07-数字电源控制.md"
      ],
      "x": 1532.0,
      "y": 496,
      "w": 124,
      "h": 40,
      "search": "数字电源控制 buck 建模、双环 pi、同步采样与保护。 控制与算法 5.7 数字电源控制 能从波形解释负载突增时，电压为什么先跌落、再恢复。 数字电源软件工程师、电源硬件工程师、电机控制工程师。 在仿真中让降压电源稳定输出 5 v，再改变输入电压和负载。"
    },
    {
      "id": "grid-pll",
      "label": "并网锁相环（PLL）",
      "desc": "三相电网同步、带宽与相位跳变仿真。",
      "cluster": "control",
      "band": "bridge",
      "priority": "optional",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/05-控制与算法/07-数字电源控制.md"
      ],
      "x": 1664.0,
      "y": 496,
      "w": 124,
      "h": 40,
      "search": "并网锁相环（pll） 三相电网同步、带宽与相位跳变仿真。 控制与算法 5.7 数字电源控制 能从波形解释负载突增时，电压为什么先跌落、再恢复。 数字电源软件工程师、电源硬件工程师、电机控制工程师。 在仿真中让降压电源稳定输出 5 v，再改变输入电压和负载。"
    },
    {
      "id": "power-topology",
      "label": "电力电子拓扑",
      "desc": "Buck、Boost、反激与正激的能量传递。",
      "cluster": "electronics",
      "band": "hardware",
      "priority": "recommended",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/10-硬件电路与PCB/03-电源设计.md"
      ],
      "x": 644.0,
      "y": 818,
      "w": 178,
      "h": 40,
      "search": "电力电子拓扑 buck、boost、反激与正激的能量传递。 电路与 pcb 10.3 电源设计 能判断一块板子的供电方案为什么这么选，能算出一个稳压器的功耗和温升，能用示波器正确测出纹波。 嵌入式硬件 · 电源 · 硬件测试与验证 拿一块现成的开发板，把它的供电链路从输入到每一路输出画成一张框图，标出每级的拓扑、输入输出电压和估计电流，再找出哪一级最热。"
    },
    {
      "id": "pid",
      "label": "PID 控制",
      "desc": "位置式/增量式 PID、串级控制、前馈与调参方法。",
      "cluster": "control",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/05-控制与算法/02-控制算法.md"
      ],
      "x": 1532.0,
      "y": 544,
      "w": 124,
      "h": 40,
      "search": "pid 控制 位置式/增量式 pid、串级控制、前馈与调参方法。 控制与算法 5.2 控制算法 能独立实现并调好一套 pid，理解 p/i/d 各自的物理意义，知道什么时候需要串级、前馈、斜坡和死区 电机控制工程师 · 机器人工程师 · 无人机工程师 · 汽车电子工程师 拿一个带编码器的直流电机，先只加 p 观察响应，再加 i 消除静差，最后加 d 抑制超调，把每一步的波形都记下来"
    },
    {
      "id": "filtering",
      "label": "基础滤波算法",
      "desc": "滑动均值、中值和一阶低通滤波。比较毛刺抑制、噪声和响应延迟。",
      "cluster": "control",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/05-控制与算法/03-滤波与姿态解算.md"
      ],
      "x": 1664.0,
      "y": 544,
      "w": 124,
      "h": 40,
      "search": "基础滤波算法 滑动均值、中值和一阶低通滤波。比较毛刺抑制、噪声和响应延迟。 控制与算法 5.3 滤波与姿态解算 能根据噪声和延迟要求选择基础滤波算法。姿态解算方向还要能解释互补滤波和卡尔曼滤波的用途。 各岗位共用基础篇。电机控制、数字电源和机器人方向重点关注延迟。 用同一组读数对比滑动均值、中值和一阶低通。保留原始波形，检查滤波后还能否看见真实变化。"
    },
    {
      "id": "attitude-fusion",
      "label": "姿态解算与传感器融合",
      "desc": "互补滤波、卡尔曼滤波与扩展卡尔曼滤波（EKF）。",
      "cluster": "control",
      "band": "bridge",
      "priority": "optional",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/05-控制与算法/03-滤波与姿态解算.md"
      ],
      "x": 1532.0,
      "y": 592,
      "w": 124,
      "h": 40,
      "search": "姿态解算与传感器融合 互补滤波、卡尔曼滤波与扩展卡尔曼滤波（ekf）。 控制与算法 5.3 滤波与姿态解算 能根据噪声和延迟要求选择基础滤波算法。姿态解算方向还要能解释互补滤波和卡尔曼滤波的用途。 各岗位共用基础篇。电机控制、数字电源和机器人方向重点关注延迟。 用同一组读数对比滑动均值、中值和一阶低通。保留原始波形，检查滤波后还能否看见真实变化。"
    },
    {
      "id": "motion",
      "label": "运动规划与运动学",
      "desc": "梯形/S 曲线规划、差速/麦轮/阿克曼运动学与机械臂 DH 解算。",
      "cluster": "control",
      "band": "bridge",
      "priority": "optional",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/05-控制与算法/04-运动规划与运动学.md"
      ],
      "x": 1664.0,
      "y": 592,
      "w": 124,
      "h": 40,
      "search": "运动规划与运动学 梯形/s 曲线规划、差速/麦轮/阿克曼运动学与机械臂 dh 解算。 控制与算法 5.4 运动规划与运动学 能实现梯形和 s 曲线速度规划，能写出差速底盘和麦轮底盘的正逆运动学，并知道阿克曼和机械臂模型解决什么问题 机器人工程师 · 无人机工程师 · 电机控制工程师 · 运动控制工程师 给一个差速小车写一条\"边走直线边转弯\"的路径，用梯形曲线规划速度，观察实际轨迹和算法仿真结果的差异"
    },
    {
      "id": "data-processing",
      "label": "数据处理与校验",
      "desc": "数据校验、协议解析与传感器数据处理。",
      "cluster": "control",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/05-控制与算法/05-数据处理与校验.md"
      ],
      "x": 1532.0,
      "y": 640,
      "w": 124,
      "h": 40,
      "search": "数据处理与校验 数据校验、协议解析与传感器数据处理。 控制与算法 5.5 数据处理与校验 能写出一个稳定的串口/网络收包解析器，能正确使用 crc，并能把原始采样值准确地换算成物理量 嵌入式软件工程师 · 物联网工程师 · mcu 驱动/bsp 工程师 · 汽车电子工程师 写一个接收框架，能正确处理\"帧头+长度+数据+crc\"格式的帧，并用压测验证它能不能扛住粘包、半包、错包、乱码"
    },
    {
      "id": "advanced-algorithms",
      "label": "进阶算法索引",
      "desc": "更进阶的算法索引与适用场景，按需查阅。",
      "cluster": "control",
      "band": "bridge",
      "priority": "optional",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/05-控制与算法/06-进阶算法索引.md"
      ],
      "x": 1664.0,
      "y": 640,
      "w": 124,
      "h": 40,
      "search": "进阶算法索引 更进阶的算法索引与适用场景，按需查阅。 控制与算法 5.6 进阶算法索引 知道进阶算法有哪些、各自解决什么问题、想深入时该往哪个方向找，不会因为\"看不懂\"而焦虑 算法工程师 · 电机控制工程师 · 机器人工程师 · 无人机工程师 · 信号处理工程师 从本篇七类里挑一类你方向相关的，只挑其中最简单的一个算法（比如观测与估计里的龙伯格观测器），花一周把它实现一遍"
    },
    {
      "id": "motor-basics",
      "label": "电机基础与选型",
      "desc": "直流/步进/无刷电机基础、参数与选型。",
      "cluster": "motor",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/06-电机与执行器/01-电机基础与选型.md"
      ],
      "x": 1236.0,
      "y": 448,
      "w": 124,
      "h": 40,
      "search": "电机基础与选型 直流/步进/无刷电机基础、参数与选型。 电机与执行器 6.1 电机基础与选型 能说清常见电机的工作原理与差异，拿到一个需求时能判断该选哪种电机、该关注哪些参数 电机控制工程师 · 机器人工程师 · 无人机工程师 · 汽车电子工程师 · 硬件工程师 找一份你手边电机的数据手册，把额定电压、额定电流、额定转速、额定转矩、堵转转矩、kv 值这些参数读出来，算出它的功率和效率"
    },
    {
      "id": "motor-driver",
      "label": "电机驱动电路",
      "desc": "H 桥、MOS 驱动、栅极驱动与续流保护。",
      "cluster": "motor",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/06-电机与执行器/02-电机驱动电路.md"
      ],
      "x": 1368.0,
      "y": 448,
      "w": 124,
      "h": 40,
      "search": "电机驱动电路 h 桥、mos 驱动、栅极驱动与续流保护。 电机与执行器 6.2 电机驱动电路 能看懂一张电机驱动原理图，能根据电机的电压电流选出合适的驱动方案，并说清自举、死区、续流这几个关键机制 电机控制工程师 · 硬件工程师 · 机器人工程师 · 汽车电子工程师 用一块常见的电机驱动模块（如 drv8313、tb6612 或 l298n）驱动一个小电机，用示波器观察 pwm 波形和电流波形，再用手堵住电机看电流怎么变"
    },
    {
      "id": "motor-control",
      "label": "电机控制算法（含 FOC）",
      "desc": "六步换相与 FOC、SVPWM、电流环/速度环/位置环。",
      "cluster": "motor",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/06-电机与执行器/03-电机控制算法.md"
      ],
      "x": 1236.0,
      "y": 496,
      "w": 124,
      "h": 40,
      "search": "电机控制算法（含 foc） 六步换相与 foc、svpwm、电流环/速度环/位置环。 电机与执行器 6.3 电机控制算法 能说清六步换相和 foc 的区别与各自适用场景，能解释坐标变换在做什么，能独立搭起一套电流环加速度环的 foc 并调通 电机控制工程师 · 机器人工程师 · 无人机工程师 · 汽车电子工程师 · 工业伺服工程师 找一块带 foc 支持的驱动板，先只跑通速度环，再逐步加电流环、位置环——每加一环都记录电流和速度波形，对比效果差异"
    },
    {
      "id": "position-sensing",
      "label": "位置与电流检测",
      "desc": "编码器、霍尔、电流采样链路与位置解算。",
      "cluster": "motor",
      "band": "bridge",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/06-电机与执行器/04-位置与电流检测.md"
      ],
      "x": 1368.0,
      "y": 496,
      "w": 124,
      "h": 40,
      "search": "位置与电流检测 编码器、霍尔、电流采样链路与位置解算。 电机与执行器 6.4 位置与电流检测 能正确接入编码器和电流采样电路，能根据转速范围选对测速方法，并说清采样值从原始数据到可用物理量中间要经过哪些处理 电机控制工程师 · 机器人工程师 · 无人机工程师 · mcu 驱动/bsp 工程师 · 汽车电子工程师 把编码器接到你的板子上，用 m 法和 t 法各测一次速度，在低速和高速下对比两种方法的精度差异"
    },
    {
      "id": "modular-actuator",
      "label": "模块化执行器",
      "desc": "把电机、驱动、减速器与控制器做成模块化的执行器。",
      "cluster": "motor",
      "band": "bridge",
      "priority": "optional",
      "routes": [
        "fullstack"
      ],
      "docs": [
        "docs/06-电机与执行器/05-模块化的执行器.md"
      ],
      "x": 1236.0,
      "y": 544,
      "w": 124,
      "h": 40,
      "search": "模块化执行器 把电机、驱动、减速器与控制器做成模块化的执行器。 电机与执行器 6.5 模块化的执行器 能正确驱动舵机和步进电机，并说清它们各自的控制精度、速度限制和失效模式 机器人工程师 · 无人机工程师 · 嵌入式软件工程师 · 3d 打印机/自动化设备工程师 用定时器输出 pwm 控制一个舵机做平滑扫动，再用另一个定时器配合驱动器让步进电机走固定的步数，用肉眼或标记确认它有没有丢步"
    },
    {
      "id": "linux-env",
      "label": "Linux 环境与路线",
      "desc": "嵌入式 Linux 的学习路线、Ubuntu 环境与开发板准备。",
      "cluster": "linux",
      "band": "software",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/08-嵌入式Linux/01-学习路线与环境.md"
      ],
      "x": 1236.0,
      "y": 126,
      "w": 178,
      "h": 40,
      "search": "linux 环境与路线 嵌入式 linux 的学习路线、ubuntu 环境与开发板准备。 嵌入式 linux 8.1 学习路线与环境 能说清楚嵌入式 linux 和单片机开发的本质差别，装好一台 ubuntu 或 wsl 环境，命令行日常操作不用查手册，并知道后面每一阶段该学什么、不该急着学什么。 嵌入式 linux 应用开发工程师 · 嵌入式软件工程师（linux 方向） · 物联网网关开发 装一台 ubuntu 虚拟机（或开启 wsl2），把文件管理、权限、进程管理、网络这四类命令各练 20 遍，做到不查文档也能完成\"找到一个大文件、看它属于谁、杀掉占用它的进程\"这套动作。"
    },
    {
      "id": "linux-app",
      "label": "Linux 应用开发",
      "desc": "Linux 系统编程、进程线程、文件与 Socket 应用开发。",
      "cluster": "linux",
      "band": "software",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/08-嵌入式Linux/02-应用层开发.md"
      ],
      "x": 1422.0,
      "y": 126,
      "w": 178,
      "h": 40,
      "search": "linux 应用开发 linux 系统编程、进程线程、文件与 socket 应用开发。 嵌入式 linux 8.2 应用层开发 能独立写出一个跑在开发板上的多进程服务程序，它会读配置文件、通过 socket 对外通信、用 epoll 管理多个连接、由 systemd 拉起来并对崩溃自动重启，日志定时轮转——并且能用 gdb 和 strace 定位它的问题。 嵌入式 linux 应用开发工程师 · 边缘计算设备软件开发 · 物联网网关开发 写一个\"设备模拟服务\"：从配置文件读端口和日志路径，监听一个 tcp 端口，接受多个客户端连接，把收到的指令打印并写进日志文件，收到 quit 指令就优雅退出。用交叉编译传到开发板上，配成 systemd 服务开机自启。"
    },
    {
      "id": "linux-driver",
      "label": "Linux 驱动开发",
      "desc": "内核模块、字符设备、设备树与 I2C/SPI 驱动。",
      "cluster": "linux",
      "band": "software",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/08-嵌入式Linux/03-驱动开发.md"
      ],
      "x": 1608.0,
      "y": 126,
      "w": 178,
      "h": 40,
      "search": "linux 驱动开发 内核模块、字符设备、设备树与 i2c/spi 驱动。 嵌入式 linux 8.3 驱动开发 能独立写出并调试一个字符设备驱动模块，用设备树描述一个新接的 i2c 或 spi 器件，让应用层通过 /dev 节点或 sysfs 节点读到数据；驱动加载失败时，能通过 dmesg 和 oops 信息判断是版本不匹配、设备树没匹配上、还是代码本身有问题。 嵌入式 linux 驱动开发工程师 · bsp 工程师 · 芯片原厂软件工程师 在现成的开发板上挑一个已经能用但你不理解的驱动，把它的源码通读一遍，对照设备树节点和原理图，在 probe 函数里加一条打印，重新编译加载，用 dmesg 确认它确实被执行到了。"
    },
    {
      "id": "linux-kernel-context",
      "label": "Linux 内核并发与中断",
      "desc": "按 Linux 内核语境理解中断上下文、并发与同步，结合具体驱动和内核子系统学习。",
      "cluster": "linux",
      "band": "software",
      "priority": "optional",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/08-嵌入式Linux/03-驱动开发.md"
      ],
      "x": 1236.0,
      "y": 174,
      "w": 178,
      "h": 40,
      "search": "linux 内核并发与中断 按 linux 内核语境理解中断上下文、并发与同步，结合具体驱动和内核子系统学习。 嵌入式 linux 8.3 驱动开发 能独立写出并调试一个字符设备驱动模块，用设备树描述一个新接的 i2c 或 spi 器件，让应用层通过 /dev 节点或 sysfs 节点读到数据；驱动加载失败时，能通过 dmesg 和 oops 信息判断是版本不匹配、设备树没匹配上、还是代码本身有问题。 嵌入式 linux 驱动开发工程师 · bsp 工程师 · 芯片原厂软件工程师 在现成的开发板上挑一个已经能用但你不理解的驱动，把它的源码通读一遍，对照设备树节点和原理图，在 probe 函数里加一条打印，重新编译加载，用 dmesg 确认它确实被执行到了。"
    },
    {
      "id": "linux-port",
      "label": "系统移植与构建",
      "desc": "U-Boot、内核配置、Buildroot/Yocto 与系统移植。",
      "cluster": "linux",
      "band": "software",
      "priority": "recommended",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/08-嵌入式Linux/04-系统移植与构建.md"
      ],
      "x": 1422.0,
      "y": 174,
      "w": 178,
      "h": 40,
      "search": "系统移植与构建 u-boot、内核配置、buildroot/yocto 与系统移植。 嵌入式 linux 8.4 系统移植与构建 能说清楚一块开发板从上电到应用服务跑起来，中间经过了哪几个阶段、每个阶段由谁负责；能用厂商 sdk 独立完成一次\"改设备树、重编内核、重新打包镜像、烧到板子上、从串口看到启动日志\"的完整流程，并在启动卡住时判断出卡在哪一段。 bsp 工程师 · 嵌入式系统工程师 · 芯片原厂软件工程师 拿一块有完整 sdk 的开发板，把它的内核配置打开，试着关掉一个你确定用不到的功能（比如某类文件系统），重新编译并烧写，对比内核镜像大小和启动时间的变化。"
    },
    {
      "id": "linux-realtime",
      "label": "实时 Linux 与性能调优",
      "desc": "实时 Linux、调度策略与性能调优。",
      "cluster": "linux",
      "band": "software",
      "priority": "optional",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/08-嵌入式Linux/05-实时Linux与性能调优.md"
      ],
      "x": 1608.0,
      "y": 174,
      "w": 178,
      "h": 40,
      "search": "实时 linux 与性能调优 实时 linux、调度策略与性能调优。 嵌入式 linux 8.5 实时 linux 与性能调优 能说清楚标准 linux 为什么不是硬实时、延迟从哪里来；能在板子上用工具测出实际的最坏延迟，判断它是否满足你的控制周期要求；如果不能满足，能给出三种可选方案并说明各自的代价。 机器人软件工程师 · 运动控制算法工程师 · 边缘计算系统工程师 在开发板上跑一个周期性任务，用高精度时钟记录每次循环的抖动，跑十分钟，看最坏值和平均值差多少。这个数字就是你这块板子的真实实时能力，比任何规格书都可信。"
    },
    {
      "id": "linux-media",
      "label": "视觉与多媒体",
      "desc": "摄像头、显示、音频与视觉多媒体开发。",
      "cluster": "linux",
      "band": "software",
      "priority": "optional",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/08-嵌入式Linux/06-视觉与多媒体.md"
      ],
      "x": 1236.0,
      "y": 222,
      "w": 178,
      "h": 40,
      "search": "视觉与多媒体 摄像头、显示、音频与视觉多媒体开发。 嵌入式 linux 8.6 视觉与多媒体 能在开发板上用摄像头采集到图像并存成文件，能说清楚采集链路（摄像头接口 → 驱动 → v4l2 → 应用）每一段由谁负责；能判断一个视觉方案里 gpu、vpu、npu 各自要做什么，并给出一个不吹牛的算力估算。 机器视觉工程师 · 边缘 ai 部署工程师 · 视频设备软件开发 在开发板上接一个摄像头，写一个程序把采集到的每帧画面做一次简单处理（比如转灰度、或者调用一个轻量模型做目标检测），统计从采集到出结果的端到端延迟和 cpu 占用。这两个数字会彻底改变你对\"性能\"的理解。"
    },
    {
      "id": "verilog",
      "label": "Verilog 与 RTL 设计",
      "desc": "Verilog/RTL、组合逻辑与时序逻辑、状态机与综合流程。",
      "cluster": "fpga",
      "band": "hardware",
      "priority": "optional",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/09-FPGA与数字逻辑/01-Verilog与RTL设计.md"
      ],
      "x": 348.0,
      "y": 818,
      "w": 124,
      "h": 40,
      "search": "verilog 与 rtl 设计 verilog/rtl、组合逻辑与时序逻辑、状态机与综合流程。 fpga 与数字逻辑 9.1 verilog 与 rtl 设计 能说清\"描述电路\"和\"写程序\"的区别，拿到一段 verilog 能判断它是组合逻辑还是时序逻辑，并能按三段式写出一条状态机。 fpga 开发工程师 · 数字 ic 设计工程师 · 硬件工程师（数字方向） 先别急着写代码，用厂商自带的示例工程跑通\"改一行逻辑 → 综合 → 实现 → 下载 → 看 led 变化\"这条完整链路，再回头看本篇。"
    },
    {
      "id": "fpga-simulation",
      "label": "RTL 仿真与验证",
      "desc": "用测试激励和波形检查 RTL 功能；仿真不能替代时序约束、静态时序分析和上板验证。",
      "cluster": "fpga",
      "band": "hardware",
      "priority": "optional",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/09-FPGA与数字逻辑/01-Verilog与RTL设计.md"
      ],
      "x": 480.0,
      "y": 818,
      "w": 124,
      "h": 40,
      "search": "rtl 仿真与验证 用测试激励和波形检查 rtl 功能；仿真不能替代时序约束、静态时序分析和上板验证。 fpga 与数字逻辑 9.1 verilog 与 rtl 设计 能说清\"描述电路\"和\"写程序\"的区别，拿到一段 verilog 能判断它是组合逻辑还是时序逻辑，并能按三段式写出一条状态机。 fpga 开发工程师 · 数字 ic 设计工程师 · 硬件工程师（数字方向） 先别急着写代码，用厂商自带的示例工程跑通\"改一行逻辑 → 综合 → 实现 → 下载 → 看 led 变化\"这条完整链路，再回头看本篇。"
    },
    {
      "id": "timing",
      "label": "时序分析与跨时钟域",
      "desc": "建立/保持时间、STA、亚稳态、跨时钟域同步与异步 FIFO。",
      "cluster": "fpga",
      "band": "hardware",
      "priority": "optional",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/09-FPGA与数字逻辑/02-时序分析与跨时钟域.md"
      ],
      "x": 348.0,
      "y": 866,
      "w": 124,
      "h": 40,
      "search": "时序分析与跨时钟域 建立/保持时间、sta、亚稳态、跨时钟域同步与异步 fifo。 fpga 与数字逻辑 9.2 时序分析与跨时钟域 能看懂时序报告里 slack 的正负分别意味着什么，能给单比特信号写出两级同步器，能说清多比特信号为什么不能直接打两拍，并会用内嵌逻辑分析仪抓出真实波形。 fpga 开发 · 数字 ic 前端与验证 · 嵌入式软硬协同 · 高端仪器与通信设备开发 在开发板上做一次\"按键跨时钟域\"实验。按键是慢速外部信号，系统时钟假设 50 mhz，先用两级同步器采它，再用内嵌逻辑分析仪同时观察第一级和第二级的输出，抓几十次按键，看看第一级有没有出现过非 0 非 1 的中间态。"
    },
    {
      "id": "fpga-ip",
      "label": "接口 IP 与软硬协同",
      "desc": "接口 IP、AXI 总线与 ARM+FPGA 软硬协同。",
      "cluster": "fpga",
      "band": "hardware",
      "priority": "optional",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/09-FPGA与数字逻辑/03-接口IP与软硬协同.md"
      ],
      "x": 480.0,
      "y": 866,
      "w": 124,
      "h": 40,
      "search": "接口 ip 与软硬协同 接口 ip、axi 总线与 arm+fpga 软硬协同。 fpga 与数字逻辑 9.3 接口 ip 与软硬协同 知道 fpga 项目里哪些部分该自己写、哪些该用 ip 核，能说清 axi 总线的作用和 arm+fpga 异构架构的分工 fpga 工程师 · 数字逻辑工程师 · 芯片验证工程师 · 异构计算工程师 · 高端仪器工程师 在一个 fpga 工程里调用一个厂商提供的 ip 核（比如 fifo 或 bram），再把它的接口接到你自己写的模块上，体会\"接口不匹配\"是怎么调试的"
    },
    {
      "id": "circuit-basics",
      "label": "电路与电子技术基础",
      "desc": "欧姆定律、运放、三极管/MOS、数字逻辑与电路分析基础。",
      "cluster": "electronics",
      "band": "hardware",
      "priority": "required",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/10-硬件电路与PCB/01-电路与电子技术基础.md"
      ],
      "x": 830.0,
      "y": 818,
      "w": 178,
      "h": 40,
      "search": "电路与电子技术基础 欧姆定律、运放、三极管/mos、数字逻辑与电路分析基础。 电路与 pcb 10.1 电路与电子技术基础 能看懂一张常见的 mcu 最小系统原理图，说清每个元件为什么在那里；面对一个异常波形，能判断问题出在供电、驱动还是信号链上。 嵌入式硬件 · 硬件测试与验证 · 电源 · 全栈（软硬协同） 找一份开源开发板的原理图（比如 stm32 最小系统板），逐个元件问自己\"能不能删掉\"。删不掉的，写清楚它防的是什么问题。"
    },
    {
      "id": "datasheet",
      "label": "数据手册阅读",
      "desc": "数据手册/参考手册/勘误表的区别，参数、时序图与推荐电路怎么读。",
      "cluster": "electronics",
      "band": "hardware",
      "priority": "required",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/12-工程素养与交付/02-数据手册阅读方法.md"
      ],
      "x": 1016.0,
      "y": 818,
      "w": 178,
      "h": 40,
      "search": "数据手册阅读 数据手册/参考手册/勘误表的区别，参数、时序图与推荐电路怎么读。 电路与 pcb 12.2 数据手册阅读方法 拿到一颗没接触过的芯片，能在一小时内找到你需要的信息并着手写驱动，而不是从头读到尾 mcu 驱动/bsp 工程师 · 硬件工程师 · 嵌入式软件工程师 · 全部硬件相关岗位 随便挑一颗你没用过的传感器芯片，只读数据手册（不看任何例程），把它的初始化序列、读数据的流程和地址写出来，然后再去对照官方例程验证"
    },
    {
      "id": "schematic-pcb",
      "label": "原理图与 PCB 设计",
      "desc": "原理图绘制、PCB 布局布线、铺铜接地与 DRC 检查。",
      "cluster": "electronics",
      "band": "hardware",
      "priority": "required",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/10-硬件电路与PCB/02-原理图与PCB设计.md"
      ],
      "x": 644.0,
      "y": 866,
      "w": 178,
      "h": 40,
      "search": "原理图与 pcb 设计 原理图绘制、pcb 布局布线、铺铜接地与 drc 检查。 电路与 pcb 10.2 原理图与 pcb 设计 能独立完成一块两层板的原理图和 pcb 设计，知道布局布线的基本规则和常见错误 硬件工程师 · 嵌入式软件工程师（需要自己做板时）· 电源工程师 把你做过的某个模块（比如一块最小系统板或一个传感器转接板）从原理图开始画一遍，导出 gerber 打样，焊出来点亮"
    },
    {
      "id": "power-design",
      "label": "电源设计",
      "desc": "LDO、Buck/Boost、电源保护与环路稳定性。",
      "cluster": "electronics",
      "band": "hardware",
      "priority": "required",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/10-硬件电路与PCB/03-电源设计.md"
      ],
      "x": 830.0,
      "y": 866,
      "w": 178,
      "h": 40,
      "search": "电源设计 ldo、buck/boost、电源保护与环路稳定性。 电路与 pcb 10.3 电源设计 能判断一块板子的供电方案为什么这么选，能算出一个稳压器的功耗和温升，能用示波器正确测出纹波。 嵌入式硬件 · 电源 · 硬件测试与验证 拿一块现成的开发板，把它的供电链路从输入到每一路输出画成一张框图，标出每级的拓扑、输入输出电压和估计电流，再找出哪一级最热。"
    },
    {
      "id": "soldering",
      "label": "焊接与返修",
      "desc": "直插/贴片焊接、返修与密脚芯片拆焊。",
      "cluster": "electronics",
      "band": "hardware",
      "priority": "recommended",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/10-硬件电路与PCB/04-焊接与返修.md"
      ],
      "x": 1016.0,
      "y": 866,
      "w": 178,
      "h": 40,
      "search": "焊接与返修 直插/贴片焊接、返修与密脚芯片拆焊。 电路与 pcb 10.4 焊接与返修 能手工焊接常见的贴片和插件元件，能判断并处理虚焊、短路、立碑这些常见焊接缺陷 硬件工程师 · 嵌入式软件工程师（开发阶段要自己改板） 找一块废板和一堆元件，练三种封装：0805 电阻、lqfp 芯片、qfn 芯片（qfn 用钢网印锡膏加风枪，不是拿烙铁逐个引脚焊）。练到能焊 qfn 不连锡，你的手工能力就够用了"
    },
    {
      "id": "emc",
      "label": "信号完整性与 EMC",
      "desc": "信号完整性、反射串扰、回流路径与 EMC 整改。",
      "cluster": "electronics",
      "band": "hardware",
      "priority": "optional",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/10-硬件电路与PCB/05-信号完整性与EMC.md"
      ],
      "x": 644.0,
      "y": 914,
      "w": 178,
      "h": 40,
      "search": "信号完整性与 emc 信号完整性、反射串扰、回流路径与 emc 整改。 电路与 pcb 10.5 信号完整性与 emc 拿到一块出问题的板子，能按\"电源 — 地 — 回流路径 — 耦合路径\"的顺序排查，而不是换元件碰运气；能判断某个接口在什么条件下必须按传输线处理。 嵌入式硬件工程师 · 硬件测试与验证工程师 · 电源工程师 · 电机控制工程师 用手上的开发板，用示波器测一路 spi 时钟或晶振的上升时间和过冲量，量出这条走线的长度，算一算它算不算传输线，再对照本篇判断这条线有没有风险。"
    },
    {
      "id": "production",
      "label": "打样量产与国产替代",
      "desc": "打样、BOM、量产测试工装与国产替代评估。",
      "cluster": "electronics",
      "band": "hardware",
      "priority": "optional",
      "routes": [
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/10-硬件电路与PCB/06-打样量产与国产替代.md",
        "docs/12-工程素养与交付/05-生产交付与BOM管理.md"
      ],
      "x": 830.0,
      "y": 914,
      "w": 178,
      "h": 40,
      "search": "打样量产与国产替代 打样、bom、量产测试工装与国产替代评估。 电路与 pcb 10.6 打样量产与国产替代 能说清一块板从\"打样\"走到\"量产\"中间要过哪些关，能整理出一份可以直接交给贴片厂的 bom，并能对一个国产替代型号给出有依据、标明了不确定项的评估结论。 嵌入式硬件 · 硬件测试与验证 · 全栈/小团队技术负责人 · 需要对接供应链的研发岗 挑一块你熟悉的板子，把它的 bom 按\"位号—料号—封装—关键参数—替代料—供货状态\"六个字段整理成一张表，再挑其中一颗芯片，找出一个国产同类并列出迁移需要重新验证的清单。 12.5 生产交付与 bom 管理 知道一个产品从\"我桌上这块能跑的板子\"到\"一千台出货\"之间要经过哪些环节，以及软件工程师在其中要配合做什么 嵌入式软件工程师 · 硬件工程师 · 产品工程师 · 测试工程师 · 项目负责人 给你的项目整理一份 bom 表（型号、封装、数量、单价、供应商、是否常用料），并把所有需要写入的\"一机一参数\"（序列号、密钥、校准值）列出来，设计一个写入方案"
    },
    {
      "id": "measurement",
      "label": "测量仪器",
      "desc": "万用表、示波器、逻辑分析仪与可调电源的使用。",
      "cluster": "instruments",
      "band": "hardware",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/11-工具仪器与仿真/01-测量仪器.md"
      ],
      "x": 1236.0,
      "y": 818,
      "w": 124,
      "h": 40,
      "search": "测量仪器 万用表、示波器、逻辑分析仪与可调电源的使用。 仪器、工具与仿真 11.1 测量仪器 能独立用万用表判断通断与短路，用逻辑分析仪抓出一段串口/i2c 数据并指出时序错在哪，用示波器正确测出电源纹波。 嵌入式硬件 · 嵌入式软件（mcu 方向） · 硬件测试与验证 · 电机控制 拿一块现成的开发板，用逻辑分析仪抓一次串口输出，把波特率、数据位、校验位都读出来，再故意把波特率改成不匹配的值，看波形变成什么样。"
    },
    {
      "id": "debugger",
      "label": "调试器与烧录",
      "desc": "J-Link/ST-Link/DAP-Link、SWD/JTAG、GDB/OpenOCD 与烧录。",
      "cluster": "instruments",
      "band": "hardware",
      "priority": "recommended",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/11-工具仪器与仿真/02-调试器与烧录工具.md"
      ],
      "x": 1368.0,
      "y": 818,
      "w": 124,
      "h": 40,
      "search": "调试器与烧录 j-link/st-link/dap-link、swd/jtag、gdb/openocd 与烧录。 仪器、工具与仿真 11.2 调试器与烧录工具 能独立接好一个调试器完成断点、单步、变量监视和调用栈回溯，遇到\"连不上芯片\"能按清单把原因定位出来。 mcu 软件 · 嵌入式硬件 · 驱动/bsp · 硬件测试与验证 · 全栈/机器人 用 st-link 或 dap-link 连上一块开发板，故意把 swd 两个引脚配置成普通 gpio 输出，亲身体会一次\"连不上\"，再按本篇的清单把它救回来。"
    },
    {
      "id": "simulation",
      "label": "电路与系统仿真",
      "desc": "电路仿真、系统仿真与硬件在环验证。",
      "cluster": "instruments",
      "band": "hardware",
      "priority": "recommended",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/11-工具仪器与仿真/03-电路与系统仿真.md"
      ],
      "x": 1236.0,
      "y": 866,
      "w": 124,
      "h": 40,
      "search": "电路与系统仿真 电路仿真、系统仿真与硬件在环验证。 仪器、工具与仿真 11.3 电路与系统仿真 能用仿真工具验证电路和算法，并知道仿真的结论在什么情况下可信、什么情况下不可信 硬件工程师 · 电源工程师 · 电机控制工程师 · 嵌入式软件工程师 用 ltspice 或类似工具仿真一个 rc 低通滤波器，扫一遍频响曲线，再实际搭出来用示波器测一次，对比两者的差异"
    },
    {
      "id": "host-tool",
      "label": "上位机与工具开发",
      "desc": "为设备写上位机、测试工具与串口调试程序。",
      "cluster": "instruments",
      "band": "hardware",
      "priority": "optional",
      "routes": [
        "software",
        "fullstack"
      ],
      "docs": [
        "docs/11-工具仪器与仿真/04-上位机与工具开发.md"
      ],
      "x": 1368.0,
      "y": 866,
      "w": 124,
      "h": 40,
      "search": "上位机与工具开发 为设备写上位机、测试工具与串口调试程序。 仪器、工具与仿真 11.4 上位机与工具开发 能独立写一个上位机工具（串口调试、数据可视化、参数配置），知道什么时候该自己写工具、什么时候用现成的 嵌入式软件工程师（mcu 方向） · 通信与物联网工程师 · 硬件测试/验证工程师 · 电机控制工程师 给你自己的项目写一个上位机：通过串口收数据、画成曲线、能下发参数，界面丑一点没关系，能用就行"
    },
    {
      "id": "requirements",
      "label": "需求分析与方案选型",
      "desc": "从需求到技术方案，七个评估维度与决策记录。",
      "cluster": "engineering",
      "band": "career",
      "priority": "recommended",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/12-工程素养与交付/01-需求分析与方案选型.md"
      ],
      "x": 348.0,
      "y": 1092,
      "w": 178,
      "h": 40,
      "search": "需求分析与方案选型 从需求到技术方案，七个评估维度与决策记录。 工程素养与交付 12.1 需求分析与方案选型 拿到一个模糊的需求时，能把它拆成可执行的技术指标，并据此做出有理有据的方案选择（而不是\"我会什么就用什么\"） 嵌入式软件工程师 · 系统工程师 · 硬件工程师 · 项目负责人 · 方案公司工程师 把你手上正在做或想做的项目，写一份一页纸的需求文档：功能清单、性能指标、成本上限、时间约束，然后列出至少两个可选方案并说明你选哪个、为什么"
    },
    {
      "id": "docs-review",
      "label": "文档、评审与版本发布",
      "desc": "项目需要哪些文档、版本号、Release Note、代码与方案评审。",
      "cluster": "engineering",
      "band": "career",
      "priority": "recommended",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/12-工程素养与交付/03-文档·评审·版本发布.md"
      ],
      "x": 534.0,
      "y": 1092,
      "w": 178,
      "h": 40,
      "search": "文档、评审与版本发布 项目需要哪些文档、版本号、release note、代码与方案评审。 工程素养与交付 12.3 文档、评审与版本发布 知道一个嵌入式项目该产出哪些文档、评审该怎么开、版本该怎么发，并能说清\"没有文档的项目\"会付出什么代价 嵌入式软件工程师 · 系统工程师 · 项目负责人 · 汽车电子工程师 · 医疗设备软件工程师 给你的项目补三份文档：一份接口说明（模块对外提供什么）、一份版本记录（每个版本改了什么）、一份问题清单（发现的问题和解决状态）"
    },
    {
      "id": "functional-safety",
      "label": "功能安全与可靠性",
      "desc": "看门狗、冗余、自检、失效安全与 IEC 61508/ISO 26262。",
      "cluster": "engineering",
      "band": "career",
      "priority": "optional",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/12-工程素养与交付/04-功能安全与可靠性.md"
      ],
      "x": 720.0,
      "y": 1092,
      "w": 178,
      "h": 40,
      "search": "功能安全与可靠性 看门狗、冗余、自检、失效安全与 iec 61508/iso 26262。 工程素养与交付 12.4 功能安全与可靠性 知道功能安全解决什么问题、iso 26262 与 iec 61508 的大致框架，能说出让你的产品更可靠的几类具体手段 汽车电子工程师 · 医疗设备软件工程师 · 工业控制工程师 · 功能安全工程师 给你的项目做一份简易 fmea 表：列出 5 个可能的失效模式、各自的后果、严重程度、现有措施和补救措施"
    },
    {
      "id": "project-ladder",
      "label": "项目实战阶梯",
      "desc": "五个难度梯度的项目清单、任务卡与验收标准。",
      "cluster": "career",
      "band": "career",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/13-学习路线与项目实战/02-项目实战阶梯.md"
      ],
      "x": 940.0,
      "y": 1092,
      "w": 178,
      "h": 40,
      "search": "项目实战阶梯 五个难度梯度的项目清单、任务卡与验收标准。 项目与求职 13.2 项目实战阶梯 知道该做什么项目、按什么顺序做、每个项目要练到什么程度才算过关 全部（项目经历是所有岗位的共同硬通货） 从本篇挑选一个高于你当前水平一级的项目立刻开始，不要等到\"学完再做\""
    },
    {
      "id": "resource-map",
      "label": "资源地图",
      "desc": "厂商资料、开源项目、社区、课程、书籍与开发板资源。",
      "cluster": "career",
      "band": "career",
      "priority": "recommended",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/13-学习路线与项目实战/03-资源地图.md"
      ],
      "x": 1126.0,
      "y": 1092,
      "w": 178,
      "h": 40,
      "search": "资源地图 厂商资料、开源项目、社区、课程、书籍与开发板资源。 项目与求职 13.3 资源地图 知道遇到问题时该去哪里找答案，不再只会\"百度一下\" 全部 从本篇里挑两个你还没用过的资源（比如某个芯片厂商的官方论坛和某个开源项目），注册并实际翻阅一次"
    },
    {
      "id": "job-prep",
      "label": "求职准备",
      "desc": "JD 解读、技能盘点、简历项目经历与面试题准备。",
      "cluster": "career",
      "band": "career",
      "priority": "required",
      "routes": [
        "software",
        "hardware",
        "fullstack"
      ],
      "docs": [
        "docs/13-学习路线与项目实战/04-求职准备.md"
      ],
      "x": 1312.0,
      "y": 1092,
      "w": 178,
      "h": 40,
      "search": "求职准备 jd 解读、技能盘点、简历项目经历与面试题准备。 项目与求职 13.4 求职准备 清楚自己该投哪些岗位、简历该怎么写、面试会被问什么、以及怎么回答才显得\"做过\"而不是\"背过\" 全部 按本篇的模板重写你的简历，把每一条项目经历都改写成\"做了什么 + 用了什么技术 + 遇到什么问题 + 怎么解决 + 结果如何\""
    }
  ],
  "docs": {
    "docs/00-导读/01-嵌入式岗位图谱.md": {
      "doc": "docs/00-导读/01-嵌入式岗位图谱.md",
      "title": "0.1 嵌入式岗位图谱",
      "number": "0.1",
      "name": "嵌入式岗位图谱",
      "summary": "能说清嵌入式行业有哪些岗位、每个岗位大致做什么、自己目前最想走哪个方向。",
      "positions": "全部（本篇即岗位地图本身）",
      "practice": "读完本篇后，去招聘网站搜索其中 2~3 个岗位，各看 10 份 JD，把反复出现的关键词抄下来，和本篇的技能表对照。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/00-%E5%AF%BC%E8%AF%BB/01-%E5%B5%8C%E5%85%A5%E5%BC%8F%E5%B2%97%E4%BD%8D%E5%9B%BE%E8%B0%B1.md",
      "localUrl": "content/doc-01-4bb95530259f.html"
    },
    "docs/00-导读/02-三条路线与技能依赖.md": {
      "doc": "docs/00-导读/02-三条路线与技能依赖.md",
      "title": "0.2 三条路线与技能依赖",
      "number": "0.2",
      "name": "三条路线与技能依赖",
      "summary": "能画出自己要走的那条路线的技能依赖链，并说清每一步的前置条件是什么。",
      "positions": "全部（本篇决定你的阅读顺序）",
      "practice": "把下面属于你那条路线的技能表抄到自己的笔记里，每学完一项就打个勾，并补上\"我做出了什么\"。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/00-%E5%AF%BC%E8%AF%BB/02-%E4%B8%89%E6%9D%A1%E8%B7%AF%E7%BA%BF%E4%B8%8E%E6%8A%80%E8%83%BD%E4%BE%9D%E8%B5%96.md",
      "localUrl": "content/doc-02-d09bd691e06d.html"
    },
    "docs/00-导读/03-怎么用这份教程.md": {
      "doc": "docs/00-导读/03-怎么用这份教程.md",
      "title": "0.3 怎么用这份教程",
      "number": "0.3",
      "name": "怎么用这份教程",
      "summary": "学完这一篇，你应该能做什么（可自检）",
      "positions": "全部",
      "practice": "读完本篇后，在笔记里写下\"三个月内我要做出来的那个东西是什么\"。写不出具体的东西，就先别往下读。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/00-%E5%AF%BC%E8%AF%BB/03-%E6%80%8E%E4%B9%88%E7%94%A8%E8%BF%99%E4%BB%BD%E6%95%99%E7%A8%8B.md",
      "localUrl": "content/doc-03-93e06c4f352d.html"
    },
    "docs/13-学习路线与项目实战/01-方向路线图.md": {
      "doc": "docs/13-学习路线与项目实战/01-方向路线图.md",
      "title": "13.1 方向路线图",
      "number": "13.1",
      "name": "方向路线图",
      "summary": "能说清嵌入式的主要方向各自需要什么能力、自己现在处在哪个阶段、下一步该做什么",
      "positions": "全部嵌入式岗位",
      "practice": "读完本篇后给自己做一次定位：写出\"我在第几阶段\"\"缺口是什么\"\"接下来三个月做什么\"，三个月后再回来看这份记录",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/13-%E5%AD%A6%E4%B9%A0%E8%B7%AF%E7%BA%BF%E4%B8%8E%E9%A1%B9%E7%9B%AE%E5%AE%9E%E6%88%98/01-%E6%96%B9%E5%90%91%E8%B7%AF%E7%BA%BF%E5%9B%BE.md",
      "localUrl": "content/doc-01-07f3cb8b14e0.html"
    },
    "docs/14-附录/01-术语表.md": {
      "doc": "docs/14-附录/01-术语表.md",
      "title": "14.1 术语表",
      "number": "14.1",
      "name": "术语表",
      "summary": "读到不认识的缩写时知道去哪查，并理解这些术语在嵌入式语境下的准确含义",
      "positions": "全部",
      "practice": "无",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/14-%E9%99%84%E5%BD%95/01-%E6%9C%AF%E8%AF%AD%E8%A1%A8.md",
      "localUrl": "content/doc-01-7d8e4437b737.html"
    },
    "docs/14-附录/02-后记.md": {
      "doc": "docs/14-附录/02-后记.md",
      "title": "14.2 后记",
      "number": "14.2",
      "name": "后记",
      "summary": "无",
      "positions": "全部",
      "practice": "无",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/14-%E9%99%84%E5%BD%95/02-%E5%90%8E%E8%AE%B0.md",
      "localUrl": "content/doc-02-f525db6171df.html"
    },
    "docs/14-附录/03-致谢.md": {
      "doc": "docs/14-附录/03-致谢.md",
      "title": "14.3 致谢",
      "number": "14.3",
      "name": "致谢",
      "summary": "无",
      "positions": "全部",
      "practice": "无",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/14-%E9%99%84%E5%BD%95/03-%E8%87%B4%E8%B0%A2.md",
      "localUrl": "content/doc-03-9aa0acac9e20.html"
    },
    "docs/14-附录/04-更新日志.md": {
      "doc": "docs/14-附录/04-更新日志.md",
      "title": "14.4 更新日志",
      "number": "14.4",
      "name": "更新日志",
      "summary": "了解这份教程的版本演进，知道最近改了什么",
      "positions": "全部",
      "practice": "无",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/14-%E9%99%84%E5%BD%95/04-%E6%9B%B4%E6%96%B0%E6%97%A5%E5%BF%97.md",
      "localUrl": "content/doc-04-740ff57dc783.html"
    },
    "docs/01-编程与软件基础/01-C语言（嵌入式视角）.md": {
      "doc": "docs/01-编程与软件基础/01-C语言（嵌入式视角）.md",
      "title": "1.1 C 语言（嵌入式视角）",
      "number": "1.1",
      "name": "C 语言（嵌入式视角）",
      "summary": "能说清 C 语言里哪些特性在嵌入式里是危险源、哪些是必需工具，能报出每个变量住在哪个段，并能写出不依赖动态内存、不越界、可重入的嵌入式代码",
      "positions": "全部嵌入式软件岗位",
      "practice": "拿一段你写过的 C 代码，逐行找出所有指针解引用、数组下标、类型转换，检查每一处是否有越界或未定义行为的可能；再把工程编译一次，打开 map 文件，找出 .text、.data、.bss 各占了多少字节",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/01-%E7%BC%96%E7%A8%8B%E4%B8%8E%E8%BD%AF%E4%BB%B6%E5%9F%BA%E7%A1%80/01-C%E8%AF%AD%E8%A8%80%EF%BC%88%E5%B5%8C%E5%85%A5%E5%BC%8F%E8%A7%86%E8%A7%92%EF%BC%89.md",
      "localUrl": "content/doc-01-c-9defe33cd82c.html"
    },
    "docs/03-嵌入式软件工程/02-构建系统与工具链.md": {
      "doc": "docs/03-嵌入式软件工程/02-构建系统与工具链.md",
      "title": "3.2 构建系统与工具链",
      "number": "3.2",
      "name": "构建系统与工具链",
      "summary": "能看懂 Makefile 和 CMakeLists，能脱离 IDE 用命令行编译你的工程，并说清交叉工具链的组成",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 嵌入式 Linux 工程师 · 汽车电子工程师",
      "practice": "把你手上任意一个 IDE 工程改造成命令行编译（写一个能用的 Makefile），并在 VS Code 里配置出一键编译加烧录",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/03-%E5%B5%8C%E5%85%A5%E5%BC%8F%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B/02-%E6%9E%84%E5%BB%BA%E7%B3%BB%E7%BB%9F%E4%B8%8E%E5%B7%A5%E5%85%B7%E9%93%BE.md",
      "localUrl": "content/doc-02-5bc48173f271.html"
    },
    "docs/01-编程与软件基础/02-数据结构与算法.md": {
      "doc": "docs/01-编程与软件基础/02-数据结构与算法.md",
      "title": "1.2 数据结构与算法",
      "number": "1.2",
      "name": "数据结构与算法",
      "summary": "能说出环形缓冲区、队列、栈、静态节点池链表、查找表各自解决什么工程问题，并知道它们在本教程哪几篇里展开",
      "positions": "全部嵌入式软件岗位",
      "practice": "用二十行代码写出环形缓冲区的读写、判空、判满、剩余长度几个函数，自己写个测试函数灌数据验证一遍；等读到 2.3 通用外设 时，再把它接到你的串口接收上",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/01-%E7%BC%96%E7%A8%8B%E4%B8%8E%E8%BD%AF%E4%BB%B6%E5%9F%BA%E7%A1%80/02-%E6%95%B0%E6%8D%AE%E7%BB%93%E6%9E%84%E4%B8%8E%E7%AE%97%E6%B3%95.md",
      "localUrl": "content/doc-02-7207ab893e90.html"
    },
    "docs/01-编程与软件基础/03-计算机组成与操作系统原理.md": {
      "doc": "docs/01-编程与软件基础/03-计算机组成与操作系统原理.md",
      "title": "1.3 计算机组成与操作系统原理",
      "number": "1.3",
      "name": "计算机组成与操作系统原理",
      "summary": "能说出总线、中断、调度、同步、死锁各自解决什么问题、在哪些现象里会撞上，并知道本教程哪几篇是它们的具体落点",
      "positions": "全部嵌入式软件岗位",
      "practice": "在 PC 上写一个小程序，开两个线程（或两个进程共享内存）各自把一个共享计数器加一千万次，看结果比两千万少了多少；再加上锁重跑一遍，对比两次的差异",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/01-%E7%BC%96%E7%A8%8B%E4%B8%8E%E8%BD%AF%E4%BB%B6%E5%9F%BA%E7%A1%80/03-%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E4%B8%8E%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F%E5%8E%9F%E7%90%86.md",
      "localUrl": "content/doc-03-bd32d7dc40e7.html"
    },
    "docs/03-嵌入式软件工程/03-Git与代码托管.md": {
      "doc": "docs/03-嵌入式软件工程/03-Git与代码托管.md",
      "title": "3.3 Git 与代码托管",
      "number": "3.3",
      "name": "Git 与代码托管",
      "summary": "能用 Git 管理你的嵌入式工程，能处理合并冲突，能写出让人看得懂的提交记录，并在代码托管平台上维护一个像样的项目主页",
      "positions": "全部嵌入式软件岗位（Git 是企业默认要求，不是加分项）",
      "practice": "把你以前的项目（哪怕是一个点灯工程）用 Git 管理起来，写一份完整的 README，推到 GitHub 或 Gitee 上",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/03-%E5%B5%8C%E5%85%A5%E5%BC%8F%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B/03-Git%E4%B8%8E%E4%BB%A3%E7%A0%81%E6%89%98%E7%AE%A1.md",
      "localUrl": "content/doc-03-git-fc6622af4564.html"
    },
    "docs/03-嵌入式软件工程/01-代码架构与分层设计.md": {
      "doc": "docs/03-嵌入式软件工程/01-代码架构与分层设计.md",
      "title": "3.1 代码架构与分层设计",
      "number": "3.1",
      "name": "代码架构与分层设计",
      "summary": "能把一个几百行的 main 函数拆成有层次的模块，能用状态机组织复杂流程，并为自己的工程定义出清晰的接口边界",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 汽车电子工程师 · 医疗设备软件工程师",
      "practice": "翻出你以前写的\"所有代码都在 main.c 里\"的工程，按本篇的分层思路重构一遍，体会改一个功能需要动几个文件的变化",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/03-%E5%B5%8C%E5%85%A5%E5%BC%8F%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B/01-%E4%BB%A3%E7%A0%81%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%88%86%E5%B1%82%E8%AE%BE%E8%AE%A1.md",
      "localUrl": "content/doc-01-9d9546c36bab.html"
    },
    "docs/03-嵌入式软件工程/04-代码规范与静态分析.md": {
      "doc": "docs/03-嵌入式软件工程/04-代码规范与静态分析.md",
      "title": "3.4 代码规范与静态分析",
      "number": "3.4",
      "name": "代码规范与静态分析",
      "summary": "能按一套明确的规范写代码，会用静态分析工具在编译前发现问题，并理解 MISRA 这类规范为什么存在",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 汽车电子工程师 · 医疗设备软件工程师",
      "practice": "把你的工程跑一遍编译器的最高警告等级（-Wall -Wextra），把所有警告清零——这一步通常能挖出好几个潜在 bug",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/03-%E5%B5%8C%E5%85%A5%E5%BC%8F%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B/04-%E4%BB%A3%E7%A0%81%E8%A7%84%E8%8C%83%E4%B8%8E%E9%9D%99%E6%80%81%E5%88%86%E6%9E%90.md",
      "localUrl": "content/doc-04-70695582e51e.html"
    },
    "docs/03-嵌入式软件工程/06-调试方法论.md": {
      "doc": "docs/03-嵌入式软件工程/06-调试方法论.md",
      "title": "3.6 调试方法论",
      "number": "3.6",
      "name": "调试方法论",
      "summary": "遇到死机、跑飞、偶发异常时，能有条理地收集证据、定位到根因，而不是靠改代码反复试探",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 电机控制工程师 · 汽车电子工程师",
      "practice": "故意写一段会触发 HardFault 的代码（比如解引用空指针），然后用调试器定位到出错的那一行，并读出压栈的寄存器值",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/03-%E5%B5%8C%E5%85%A5%E5%BC%8F%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B/06-%E8%B0%83%E8%AF%95%E6%96%B9%E6%B3%95%E8%AE%BA.md",
      "localUrl": "content/doc-06-e7b195c6fff1.html"
    },
    "docs/03-嵌入式软件工程/05-测试与验证.md": {
      "doc": "docs/03-嵌入式软件工程/05-测试与验证.md",
      "title": "3.5 测试与验证",
      "number": "3.5",
      "name": "测试与验证",
      "summary": "能为嵌入式项目设计出可执行的测试方案，知道哪些能自动化、哪些必须上硬件测，并能把测试变成日常习惯而不是交付前的一次运动",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 汽车电子工程师 · 医疗设备软件工程师",
      "practice": "给你的一个算法模块（比如 PID 或滤波器）写一套能在 PC 上跑的单元测试，覆盖正常值、边界值和异常输入",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/03-%E5%B5%8C%E5%85%A5%E5%BC%8F%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B/05-%E6%B5%8B%E8%AF%95%E4%B8%8E%E9%AA%8C%E8%AF%81.md",
      "localUrl": "content/doc-05-6d90e1496152.html"
    },
    "docs/02-MCU与体系结构/01-单片机平台选型.md": {
      "doc": "docs/02-MCU与体系结构/01-单片机平台选型.md",
      "title": "2.1 单片机平台选型",
      "number": "2.1",
      "name": "单片机平台选型",
      "summary": "能说清主流单片机平台各自的定位与取舍，知道国产 MCU 替代的边界在哪里，并能为自己要做的项目选出合适的平台",
      "positions": "全部嵌入式软件岗位（选型判断是嵌入式工程师的通用能力，不是某一类岗位专属）",
      "practice": "拿你手上或打算买的一块板子，对照本篇的选型维度（内核、主频、Flash/RAM、外设、封装、生态、供货）逐项查一遍数据手册，看看它适合做什么、不适合做什么",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/02-MCU%E4%B8%8E%E4%BD%93%E7%B3%BB%E7%BB%93%E6%9E%84/01-%E5%8D%95%E7%89%87%E6%9C%BA%E5%B9%B3%E5%8F%B0%E9%80%89%E5%9E%8B.md",
      "localUrl": "content/doc-01-e73db3807c55.html"
    },
    "docs/02-MCU与体系结构/02-Cortex-M内核与启动流程.md": {
      "doc": "docs/02-MCU与体系结构/02-Cortex-M内核与启动流程.md",
      "title": "2.2 Cortex-M 内核与启动流程",
      "number": "2.2",
      "name": "Cortex-M 内核与启动流程",
      "summary": "能说清 Cortex-M 内核的特权级别、异常模型与内存映射，并能独立分析一次上电启动到 main 的完整过程",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 电机控制工程师 · 汽车电子工程师",
      "practice": "打开一份厂商启动文件（startup_xxx.s），逐行读一遍，标出栈指针在哪里被设置、.data 在哪里被搬运、中断向量表的前 16 项分别是什么",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/02-MCU%E4%B8%8E%E4%BD%93%E7%B3%BB%E7%BB%93%E6%9E%84/02-Cortex-M%E5%86%85%E6%A0%B8%E4%B8%8E%E5%90%AF%E5%8A%A8%E6%B5%81%E7%A8%8B.md",
      "localUrl": "content/doc-02-cortex-m-6ff6d335a493.html"
    },
    "docs/02-MCU与体系结构/03-通用外设.md": {
      "doc": "docs/02-MCU与体系结构/03-通用外设.md",
      "title": "2.3 通用外设",
      "number": "2.3",
      "name": "通用外设",
      "summary": "能独立配置 GPIO、定时器、ADC、DMA、串口等常用外设，并能根据需求判断该用哪个外设、该怎么配置",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 电机控制工程师 · 汽车电子工程师",
      "practice": "用同一个定时器分别实现三个功能——精确定时中断、PWM 输出、输入捕获测频率，体会\"一个外设的多种用法\"",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/02-MCU%E4%B8%8E%E4%BD%93%E7%B3%BB%E7%BB%93%E6%9E%84/03-%E9%80%9A%E7%94%A8%E5%A4%96%E8%AE%BE.md",
      "localUrl": "content/doc-03-cfe8adc523b2.html"
    },
    "docs/02-MCU与体系结构/04-中断系统与低功耗.md": {
      "doc": "docs/02-MCU与体系结构/04-中断系统与低功耗.md",
      "title": "2.4 中断系统与低功耗",
      "number": "2.4",
      "name": "中断系统与低功耗",
      "summary": "能正确设计中断服务函数、判断哪些代码必须放进中断哪些必须移出，并能为电池供电设备做出一套可行的低功耗方案",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 物联网工程师 · 电机控制工程师",
      "practice": "写一个按键中断，分别在中断里和主循环里处理消抖与业务逻辑，用示波器或翻转引脚对比两者的实时性与 CPU 占用差异",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/02-MCU%E4%B8%8E%E4%BD%93%E7%B3%BB%E7%BB%93%E6%9E%84/04-%E4%B8%AD%E6%96%AD%E7%B3%BB%E7%BB%9F%E4%B8%8E%E4%BD%8E%E5%8A%9F%E8%80%97.md",
      "localUrl": "content/doc-04-e1378e2f08e1.html"
    },
    "docs/02-MCU与体系结构/05-Flash存储与参数管理.md": {
      "doc": "docs/02-MCU与体系结构/05-Flash存储与参数管理.md",
      "title": "2.5 Flash 存储与参数管理",
      "number": "2.5",
      "name": "Flash 存储与参数管理",
      "summary": "能设计一套掉电安全、寿命可控的参数存储方案，并说清 Flash 读写擦的约束和磨损均衡的基本做法",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 物联网工程师 · 汽车电子工程师",
      "practice": "给你的项目做一个配置参数存储模块：支持写入、读取、恢复出厂设置，能通过串口修改参数，并且拔电重启后参数不丢",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/02-MCU%E4%B8%8E%E4%BD%93%E7%B3%BB%E7%BB%93%E6%9E%84/05-Flash%E5%AD%98%E5%82%A8%E4%B8%8E%E5%8F%82%E6%95%B0%E7%AE%A1%E7%90%86.md",
      "localUrl": "content/doc-05-flash-de9253e3e39f.html"
    },
    "docs/03-嵌入式软件工程/07-Bootloader与OTA升级.md": {
      "doc": "docs/03-嵌入式软件工程/07-Bootloader与OTA升级.md",
      "title": "3.7 Bootloader 与 OTA 升级",
      "number": "3.7",
      "name": "Bootloader 与 OTA 升级",
      "summary": "能给自己的项目设计一套分区方案，做出一个可用的 Bootloader，并说清双区备份、升级失败回滚、掉电保护分别解决了什么问题",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 物联网工程师 · 汽车电子工程师",
      "practice": "在一块你熟悉的最小系统板上实现一个最小可用的 Bootloader：上电先跑 Bootloader，通过串口接收新固件写入 APP 区，写完跳过去运行。不要求任何花哨功能，能跳转起来就算成功",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/03-%E5%B5%8C%E5%85%A5%E5%BC%8F%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B/07-Bootloader%E4%B8%8EOTA%E5%8D%87%E7%BA%A7.md",
      "localUrl": "content/doc-07-bootloader-ota-c3f059bceedf.html"
    },
    "docs/07-通信与物联网/01-总线协议.md": {
      "doc": "docs/07-通信与物联网/01-总线协议.md",
      "title": "7.1 总线协议",
      "number": "7.1",
      "name": "总线协议",
      "summary": "能说清 UART、I2C、SPI、CAN、RS-485 的物理层与协议层差异，拿到一个新器件时能判断该用哪种总线、怎么接、怎么配",
      "positions": "嵌入式软件工程师 · MCU 驱动/BSP 工程师 · 电机控制工程师 · 汽车电子工程师 · 物联网工程师",
      "practice": "用逻辑分析仪分别抓一次 I2C 和 SPI 的通信波形，对照数据手册的时序图逐段确认——这是掌握总线最快的路径",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/07-%E9%80%9A%E4%BF%A1%E4%B8%8E%E7%89%A9%E8%81%94%E7%BD%91/01-%E6%80%BB%E7%BA%BF%E5%8D%8F%E8%AE%AE.md",
      "localUrl": "content/doc-01-04d29b620bec.html"
    },
    "docs/07-通信与物联网/02-网络与应用层协议.md": {
      "doc": "docs/07-通信与物联网/02-网络与应用层协议.md",
      "title": "7.2 网络与应用层协议",
      "number": "7.2",
      "name": "网络与应用层协议",
      "summary": "能说清 TCP/IP 分层和常用应用层协议的差异，能根据项目需求在 MQTT / HTTP / CoAP / Modbus TCP 之间做出选择",
      "positions": "物联网工程师 · 通信与物联网工程师 · 汽车电子工程师 · 边缘网关工程师",
      "practice": "用一块联网的开发板，把同一份传感器数据分别通过 HTTP 和 MQTT 发出去，对比代码复杂度、流量和实时性",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/07-%E9%80%9A%E4%BF%A1%E4%B8%8E%E7%89%A9%E8%81%94%E7%BD%91/02-%E7%BD%91%E7%BB%9C%E4%B8%8E%E5%BA%94%E7%94%A8%E5%B1%82%E5%8D%8F%E8%AE%AE.md",
      "localUrl": "content/doc-02-308b10232cbf.html"
    },
    "docs/07-通信与物联网/03-无线通信模块.md": {
      "doc": "docs/07-通信与物联网/03-无线通信模块.md",
      "title": "7.3 无线通信模块",
      "number": "7.3",
      "name": "无线通信模块",
      "summary": "能根据项目的距离、带宽、功耗、成本需求选出合适的无线方案，并说清 AT 指令开发模式的全部流程和常见故障",
      "positions": "物联网工程师 · 嵌入式软件工程师 · 通信与物联网工程师 · 消费电子工程师",
      "practice": "用一块 ESP32 或一个 WiFi 模组，实现设备上电自动连网、断线自动重连、定时上报数据到服务器——\"能自动重连\"才算完成",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/07-%E9%80%9A%E4%BF%A1%E4%B8%8E%E7%89%A9%E8%81%94%E7%BD%91/03-%E6%97%A0%E7%BA%BF%E9%80%9A%E4%BF%A1%E6%A8%A1%E5%9D%97.md",
      "localUrl": "content/doc-03-4d5fb9669c09.html"
    },
    "docs/07-通信与物联网/04-云平台接入.md": {
      "doc": "docs/07-通信与物联网/04-云平台接入.md",
      "title": "7.4 云平台接入",
      "number": "7.4",
      "name": "云平台接入",
      "summary": "能独立把一台设备接入云平台，实现数据上报、命令下发、设备在线状态管理，并能说清设备端需要做哪些可靠性设计",
      "positions": "物联网工程师 · 通信与物联网工程师 · 嵌入式软件工程师 · 边缘网关工程师",
      "practice": "用一个 ESP32 或 4G 模组，把温湿度数据通过 MQTT 上报到一个云平台（阿里云 IoT、OneNET、EMQX 自建都行），并在平台上做出一条能自动重连、离线可缓存的数据曲线",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/07-%E9%80%9A%E4%BF%A1%E4%B8%8E%E7%89%A9%E8%81%94%E7%BD%91/04-%E4%BA%91%E5%B9%B3%E5%8F%B0%E6%8E%A5%E5%85%A5.md",
      "localUrl": "content/doc-04-48c10125b99f.html"
    },
    "docs/07-通信与物联网/05-安全与加密.md": {
      "doc": "docs/07-通信与物联网/05-安全与加密.md",
      "title": "7.5 安全与加密",
      "number": "7.5",
      "name": "安全与加密",
      "summary": "能识别嵌入式产品的主要安全风险，知道哈希、对称加密、非对称加密、签名各自解决什么问题，并能为一台设备设计出基本的安全方案",
      "positions": "物联网工程师 · 汽车电子工程师 · 通信与物联网工程师 · 嵌入式软件工程师",
      "practice": "给你的设备加上两条最基础的安全措施——固件带 CRC + 签名校验才允许升级，以及设备与服务器之间用 TLS 通信，然后思考\"这样真的够安全吗\"",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/07-%E9%80%9A%E4%BF%A1%E4%B8%8E%E7%89%A9%E8%81%94%E7%BD%91/05-%E5%AE%89%E5%85%A8%E4%B8%8E%E5%8A%A0%E5%AF%86.md",
      "localUrl": "content/doc-05-259aae512a77.html"
    },
    "docs/07-通信与物联网/06-协议栈与中间件.md": {
      "doc": "docs/07-通信与物联网/06-协议栈与中间件.md",
      "title": "7.6 协议栈与中间件",
      "number": "7.6",
      "name": "协议栈与中间件",
      "summary": "知道哪些轮子不该自己造、该用哪个现成协议栈，并能判断引入一个中间件会带来多少 RAM/Flash/复杂度成本",
      "positions": "物联网工程师 · 通信与物联网工程师 · 嵌入式 Linux 应用工程师 · 嵌入式软件工程师",
      "practice": "在单片机上移植 lwIP 或 FreeRTOS-Plus-TCP，跑通一个 TCP echo 服务，并记录它占用了多少 RAM 和 Flash",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/07-%E9%80%9A%E4%BF%A1%E4%B8%8E%E7%89%A9%E8%81%94%E7%BD%91/06-%E5%8D%8F%E8%AE%AE%E6%A0%88%E4%B8%8E%E4%B8%AD%E9%97%B4%E4%BB%B6.md",
      "localUrl": "content/doc-06-56ef7ff89706.html"
    },
    "docs/04-实时操作系统/01-RTOS概述与裸机局限.md": {
      "doc": "docs/04-实时操作系统/01-RTOS概述与裸机局限.md",
      "title": "4.1 RTOS 概述与裸机局限",
      "number": "4.1",
      "name": "RTOS 概述与裸机局限",
      "summary": "能判断一个项目该用裸机还是 RTOS，能说清 RTOS 到底解决了什么问题、又带来了什么代价",
      "positions": "嵌入式软件工程师 · 电机控制工程师 · 物联网工程师 · 汽车电子工程师",
      "practice": "把同一个功能（按键 + 串口收发 + 定时闪灯）分别用裸机前后台和 FreeRTOS 写一遍，对比代码结构和可维护性",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/04-%E5%AE%9E%E6%97%B6%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F/01-RTOS%E6%A6%82%E8%BF%B0%E4%B8%8E%E8%A3%B8%E6%9C%BA%E5%B1%80%E9%99%90.md",
      "localUrl": "content/doc-01-rtos-0bbb26127ac2.html"
    },
    "docs/04-实时操作系统/02-FreeRTOS.md": {
      "doc": "docs/04-实时操作系统/02-FreeRTOS.md",
      "title": "4.2 FreeRTOS",
      "number": "4.2",
      "name": "FreeRTOS",
      "summary": "能独立用 FreeRTOS 搭起一个多任务工程，正确使用任务、队列、信号量、互斥锁，并能说清每种的适用场景",
      "positions": "嵌入式软件工程师 · 电机控制工程师 · 物联网工程师 · 汽车电子工程师",
      "practice": "用 FreeRTOS 写一个三任务系统——一个任务采集 ADC、一个任务做数据处理、一个任务通过串口上报，三者之间用队列传递数据",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/04-%E5%AE%9E%E6%97%B6%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F/02-FreeRTOS.md",
      "localUrl": "content/doc-02-freertos-7a7f8bcdb35a.html"
    },
    "docs/04-实时操作系统/04-RTOS常见问题.md": {
      "doc": "docs/04-实时操作系统/04-RTOS常见问题.md",
      "title": "4.4 RTOS 常见问题",
      "number": "4.4",
      "name": "RTOS 常见问题",
      "summary": "遇到任务卡死、系统跑飞、变量被莫名篡改时，能系统性地定位是调度、同步还是内存的问题",
      "positions": "嵌入式软件工程师 · 电机控制工程师 · 物联网工程师 · 汽车电子工程师",
      "practice": "故意在一个任务里制造死锁（两个任务各拿一把锁再去申请对方的锁），用调试器观察现象，然后用超时机制修复它",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/04-%E5%AE%9E%E6%97%B6%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F/04-RTOS%E5%B8%B8%E8%A7%81%E9%97%AE%E9%A2%98.md",
      "localUrl": "content/doc-04-rtos-06f849acefab.html"
    },
    "docs/04-实时操作系统/03-RT-Thread与其他RTOS.md": {
      "doc": "docs/04-实时操作系统/03-RT-Thread与其他RTOS.md",
      "title": "4.3 RT-Thread 与其他 RTOS",
      "number": "4.3",
      "name": "RT-Thread 与其他 RTOS",
      "summary": "了解主流 RTOS 的定位差异，能根据项目需求（国产化、生态、许可证、资源）做出选择",
      "positions": "嵌入式软件工程师 · 物联网工程师 · 国产芯片方案工程师 · 汽车电子工程师",
      "practice": "在 RT-Thread 上跑一次官方的 finsh 命令行，通过串口输入命令查看任务状态和内存占用，体会\"带 Shell 的 RTOS\"和 FreeRTOS 的体验差异",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/04-%E5%AE%9E%E6%97%B6%E6%93%8D%E4%BD%9C%E7%B3%BB%E7%BB%9F/03-RT-Thread%E4%B8%8E%E5%85%B6%E4%BB%96RTOS.md",
      "localUrl": "content/doc-03-rt-thread-rtos-a424cfa67c80.html"
    },
    "docs/05-控制与算法/01-常见算法总览.md": {
      "doc": "docs/05-控制与算法/01-常见算法总览.md",
      "title": "5.1 常见算法总览",
      "number": "5.1",
      "name": "常见算法总览",
      "summary": "知道嵌入式项目里会用到哪几类算法、各自解决什么问题，遇到具体问题时能判断该往哪个方向找答案",
      "positions": "电机控制工程师 · 嵌入式软件工程师 · 机器人工程师 · 无人机工程师",
      "practice": "翻一遍自己做过的项目，把用到过的算法按本篇的分类表归一下类，找出自己完全空白的类别",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/05-%E6%8E%A7%E5%88%B6%E4%B8%8E%E7%AE%97%E6%B3%95/01-%E5%B8%B8%E8%A7%81%E7%AE%97%E6%B3%95%E6%80%BB%E8%A7%88.md",
      "localUrl": "content/doc-01-9d85d13ef144.html"
    },
    "docs/05-控制与算法/08-自动控制基础.md": {
      "doc": "docs/05-控制与算法/08-自动控制基础.md",
      "title": "5.8 自动控制基础",
      "number": "5.8",
      "name": "自动控制基础",
      "summary": "能画出反馈路径，区分跟踪误差与负载扰动，从曲线判断响应速度、超调和稳态误差。",
      "positions": "各岗位共用。电机、机器人、数字电源和电源硬件方向继续学建模与稳定性。",
      "practice": "用表格模拟风扇调速，比较固定输出、负反馈和延迟反馈。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/05-%E6%8E%A7%E5%88%B6%E4%B8%8E%E7%AE%97%E6%B3%95/08-%E8%87%AA%E5%8A%A8%E6%8E%A7%E5%88%B6%E5%9F%BA%E7%A1%80.md",
      "localUrl": "content/doc-08-5931c35079ce.html"
    },
    "docs/05-控制与算法/07-数字电源控制.md": {
      "doc": "docs/05-控制与算法/07-数字电源控制.md",
      "title": "5.7 数字电源控制",
      "number": "5.7",
      "name": "数字电源控制",
      "summary": "能从波形解释负载突增时，电压为什么先跌落、再恢复。",
      "positions": "数字电源软件工程师、电源硬件工程师、电机控制工程师。",
      "practice": "在仿真中让降压电源稳定输出 5 V，再改变输入电压和负载。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/05-%E6%8E%A7%E5%88%B6%E4%B8%8E%E7%AE%97%E6%B3%95/07-%E6%95%B0%E5%AD%97%E7%94%B5%E6%BA%90%E6%8E%A7%E5%88%B6.md",
      "localUrl": "content/doc-07-a4e30b0c784d.html"
    },
    "docs/10-硬件电路与PCB/03-电源设计.md": {
      "doc": "docs/10-硬件电路与PCB/03-电源设计.md",
      "title": "10.3 电源设计",
      "number": "10.3",
      "name": "电源设计",
      "summary": "能判断一块板子的供电方案为什么这么选，能算出一个稳压器的功耗和温升，能用示波器正确测出纹波。",
      "positions": "嵌入式硬件 · 电源 · 硬件测试与验证",
      "practice": "拿一块现成的开发板，把它的供电链路从输入到每一路输出画成一张框图，标出每级的拓扑、输入输出电压和估计电流，再找出哪一级最热。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/10-%E7%A1%AC%E4%BB%B6%E7%94%B5%E8%B7%AF%E4%B8%8EPCB/03-%E7%94%B5%E6%BA%90%E8%AE%BE%E8%AE%A1.md",
      "localUrl": "content/doc-03-8f54fbd06b3a.html"
    },
    "docs/05-控制与算法/02-控制算法.md": {
      "doc": "docs/05-控制与算法/02-控制算法.md",
      "title": "5.2 控制算法",
      "number": "5.2",
      "name": "控制算法",
      "summary": "能独立实现并调好一套 PID，理解 P/I/D 各自的物理意义，知道什么时候需要串级、前馈、斜坡和死区",
      "positions": "电机控制工程师 · 机器人工程师 · 无人机工程师 · 汽车电子工程师",
      "practice": "拿一个带编码器的直流电机，先只加 P 观察响应，再加 I 消除静差，最后加 D 抑制超调，把每一步的波形都记下来",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/05-%E6%8E%A7%E5%88%B6%E4%B8%8E%E7%AE%97%E6%B3%95/02-%E6%8E%A7%E5%88%B6%E7%AE%97%E6%B3%95.md",
      "localUrl": "content/doc-02-8db615d3a2e0.html"
    },
    "docs/05-控制与算法/03-滤波与姿态解算.md": {
      "doc": "docs/05-控制与算法/03-滤波与姿态解算.md",
      "title": "5.3 滤波与姿态解算",
      "number": "5.3",
      "name": "滤波与姿态解算",
      "summary": "能根据噪声和延迟要求选择基础滤波算法。姿态解算方向还要能解释互补滤波和卡尔曼滤波的用途。",
      "positions": "各岗位共用基础篇。电机控制、数字电源和机器人方向重点关注延迟。",
      "practice": "用同一组读数对比滑动均值、中值和一阶低通。保留原始波形，检查滤波后还能否看见真实变化。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/05-%E6%8E%A7%E5%88%B6%E4%B8%8E%E7%AE%97%E6%B3%95/03-%E6%BB%A4%E6%B3%A2%E4%B8%8E%E5%A7%BF%E6%80%81%E8%A7%A3%E7%AE%97.md",
      "localUrl": "content/doc-03-e1d7ba8344ea.html"
    },
    "docs/05-控制与算法/04-运动规划与运动学.md": {
      "doc": "docs/05-控制与算法/04-运动规划与运动学.md",
      "title": "5.4 运动规划与运动学",
      "number": "5.4",
      "name": "运动规划与运动学",
      "summary": "能实现梯形和 S 曲线速度规划，能写出差速底盘和麦轮底盘的正逆运动学，并知道阿克曼和机械臂模型解决什么问题",
      "positions": "机器人工程师 · 无人机工程师 · 电机控制工程师 · 运动控制工程师",
      "practice": "给一个差速小车写一条\"边走直线边转弯\"的路径，用梯形曲线规划速度，观察实际轨迹和算法仿真结果的差异",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/05-%E6%8E%A7%E5%88%B6%E4%B8%8E%E7%AE%97%E6%B3%95/04-%E8%BF%90%E5%8A%A8%E8%A7%84%E5%88%92%E4%B8%8E%E8%BF%90%E5%8A%A8%E5%AD%A6.md",
      "localUrl": "content/doc-04-e2bfa3088a69.html"
    },
    "docs/05-控制与算法/05-数据处理与校验.md": {
      "doc": "docs/05-控制与算法/05-数据处理与校验.md",
      "title": "5.5 数据处理与校验",
      "number": "5.5",
      "name": "数据处理与校验",
      "summary": "能写出一个稳定的串口/网络收包解析器，能正确使用 CRC，并能把原始采样值准确地换算成物理量",
      "positions": "嵌入式软件工程师 · 物联网工程师 · MCU 驱动/BSP 工程师 · 汽车电子工程师",
      "practice": "写一个接收框架，能正确处理\"帧头+长度+数据+CRC\"格式的帧，并用压测验证它能不能扛住粘包、半包、错包、乱码",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/05-%E6%8E%A7%E5%88%B6%E4%B8%8E%E7%AE%97%E6%B3%95/05-%E6%95%B0%E6%8D%AE%E5%A4%84%E7%90%86%E4%B8%8E%E6%A0%A1%E9%AA%8C.md",
      "localUrl": "content/doc-05-df554464b36d.html"
    },
    "docs/05-控制与算法/06-进阶算法索引.md": {
      "doc": "docs/05-控制与算法/06-进阶算法索引.md",
      "title": "5.6 进阶算法索引",
      "number": "5.6",
      "name": "进阶算法索引",
      "summary": "知道进阶算法有哪些、各自解决什么问题、想深入时该往哪个方向找，不会因为\"看不懂\"而焦虑",
      "positions": "算法工程师 · 电机控制工程师 · 机器人工程师 · 无人机工程师 · 信号处理工程师",
      "practice": "从本篇七类里挑一类你方向相关的，只挑其中最简单的一个算法（比如观测与估计里的龙伯格观测器），花一周把它实现一遍",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/05-%E6%8E%A7%E5%88%B6%E4%B8%8E%E7%AE%97%E6%B3%95/06-%E8%BF%9B%E9%98%B6%E7%AE%97%E6%B3%95%E7%B4%A2%E5%BC%95.md",
      "localUrl": "content/doc-06-2ffaa7e67412.html"
    },
    "docs/06-电机与执行器/01-电机基础与选型.md": {
      "doc": "docs/06-电机与执行器/01-电机基础与选型.md",
      "title": "6.1 电机基础与选型",
      "number": "6.1",
      "name": "电机基础与选型",
      "summary": "能说清常见电机的工作原理与差异，拿到一个需求时能判断该选哪种电机、该关注哪些参数",
      "positions": "电机控制工程师 · 机器人工程师 · 无人机工程师 · 汽车电子工程师 · 硬件工程师",
      "practice": "找一份你手边电机的数据手册，把额定电压、额定电流、额定转速、额定转矩、堵转转矩、KV 值这些参数读出来，算出它的功率和效率",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/06-%E7%94%B5%E6%9C%BA%E4%B8%8E%E6%89%A7%E8%A1%8C%E5%99%A8/01-%E7%94%B5%E6%9C%BA%E5%9F%BA%E7%A1%80%E4%B8%8E%E9%80%89%E5%9E%8B.md",
      "localUrl": "content/doc-01-8e51d3079e20.html"
    },
    "docs/06-电机与执行器/02-电机驱动电路.md": {
      "doc": "docs/06-电机与执行器/02-电机驱动电路.md",
      "title": "6.2 电机驱动电路",
      "number": "6.2",
      "name": "电机驱动电路",
      "summary": "能看懂一张电机驱动原理图，能根据电机的电压电流选出合适的驱动方案，并说清自举、死区、续流这几个关键机制",
      "positions": "电机控制工程师 · 硬件工程师 · 机器人工程师 · 汽车电子工程师",
      "practice": "用一块常见的电机驱动模块（如 DRV8313、TB6612 或 L298N）驱动一个小电机，用示波器观察 PWM 波形和电流波形，再用手堵住电机看电流怎么变",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/06-%E7%94%B5%E6%9C%BA%E4%B8%8E%E6%89%A7%E8%A1%8C%E5%99%A8/02-%E7%94%B5%E6%9C%BA%E9%A9%B1%E5%8A%A8%E7%94%B5%E8%B7%AF.md",
      "localUrl": "content/doc-02-3b7ff3b3fccc.html"
    },
    "docs/06-电机与执行器/03-电机控制算法.md": {
      "doc": "docs/06-电机与执行器/03-电机控制算法.md",
      "title": "6.3 电机控制算法",
      "number": "6.3",
      "name": "电机控制算法",
      "summary": "能说清六步换相和 FOC 的区别与各自适用场景，能解释坐标变换在做什么，能独立搭起一套电流环加速度环的 FOC 并调通",
      "positions": "电机控制工程师 · 机器人工程师 · 无人机工程师 · 汽车电子工程师 · 工业伺服工程师",
      "practice": "找一块带 FOC 支持的驱动板，先只跑通速度环，再逐步加电流环、位置环——每加一环都记录电流和速度波形，对比效果差异",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/06-%E7%94%B5%E6%9C%BA%E4%B8%8E%E6%89%A7%E8%A1%8C%E5%99%A8/03-%E7%94%B5%E6%9C%BA%E6%8E%A7%E5%88%B6%E7%AE%97%E6%B3%95.md",
      "localUrl": "content/doc-03-ae719c8bb1cd.html"
    },
    "docs/06-电机与执行器/04-位置与电流检测.md": {
      "doc": "docs/06-电机与执行器/04-位置与电流检测.md",
      "title": "6.4 位置与电流检测",
      "number": "6.4",
      "name": "位置与电流检测",
      "summary": "能正确接入编码器和电流采样电路，能根据转速范围选对测速方法，并说清采样值从原始数据到可用物理量中间要经过哪些处理",
      "positions": "电机控制工程师 · 机器人工程师 · 无人机工程师 · MCU 驱动/BSP 工程师 · 汽车电子工程师",
      "practice": "把编码器接到你的板子上，用 M 法和 T 法各测一次速度，在低速和高速下对比两种方法的精度差异",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/06-%E7%94%B5%E6%9C%BA%E4%B8%8E%E6%89%A7%E8%A1%8C%E5%99%A8/04-%E4%BD%8D%E7%BD%AE%E4%B8%8E%E7%94%B5%E6%B5%81%E6%A3%80%E6%B5%8B.md",
      "localUrl": "content/doc-04-3522352175b6.html"
    },
    "docs/06-电机与执行器/05-模块化的执行器.md": {
      "doc": "docs/06-电机与执行器/05-模块化的执行器.md",
      "title": "6.5 模块化的执行器",
      "number": "6.5",
      "name": "模块化的执行器",
      "summary": "能正确驱动舵机和步进电机，并说清它们各自的控制精度、速度限制和失效模式",
      "positions": "机器人工程师 · 无人机工程师 · 嵌入式软件工程师 · 3D 打印机/自动化设备工程师",
      "practice": "用定时器输出 PWM 控制一个舵机做平滑扫动，再用另一个定时器配合驱动器让步进电机走固定的步数，用肉眼或标记确认它有没有丢步",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/06-%E7%94%B5%E6%9C%BA%E4%B8%8E%E6%89%A7%E8%A1%8C%E5%99%A8/05-%E6%A8%A1%E5%9D%97%E5%8C%96%E7%9A%84%E6%89%A7%E8%A1%8C%E5%99%A8.md",
      "localUrl": "content/doc-05-f58d0fd000e2.html"
    },
    "docs/08-嵌入式Linux/01-学习路线与环境.md": {
      "doc": "docs/08-嵌入式Linux/01-学习路线与环境.md",
      "title": "8.1 学习路线与环境",
      "number": "8.1",
      "name": "学习路线与环境",
      "summary": "能说清楚嵌入式 Linux 和单片机开发的本质差别，装好一台 Ubuntu 或 WSL 环境，命令行日常操作不用查手册，并知道后面每一阶段该学什么、不该急着学什么。",
      "positions": "嵌入式 Linux 应用开发工程师 · 嵌入式软件工程师（Linux 方向） · 物联网网关开发",
      "practice": "装一台 Ubuntu 虚拟机（或开启 WSL2），把文件管理、权限、进程管理、网络这四类命令各练 20 遍，做到不查文档也能完成\"找到一个大文件、看它属于谁、杀掉占用它的进程\"这套动作。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/08-%E5%B5%8C%E5%85%A5%E5%BC%8FLinux/01-%E5%AD%A6%E4%B9%A0%E8%B7%AF%E7%BA%BF%E4%B8%8E%E7%8E%AF%E5%A2%83.md",
      "localUrl": "content/doc-01-5ddbb94fb22d.html"
    },
    "docs/08-嵌入式Linux/02-应用层开发.md": {
      "doc": "docs/08-嵌入式Linux/02-应用层开发.md",
      "title": "8.2 应用层开发",
      "number": "8.2",
      "name": "应用层开发",
      "summary": "能独立写出一个跑在开发板上的多进程服务程序，它会读配置文件、通过 Socket 对外通信、用 epoll 管理多个连接、由 systemd 拉起来并对崩溃自动重启，日志定时轮转——并且能用 gdb 和 strace 定位它的问题。",
      "positions": "嵌入式 Linux 应用开发工程师 · 边缘计算设备软件开发 · 物联网网关开发",
      "practice": "写一个\"设备模拟服务\"：从配置文件读端口和日志路径，监听一个 TCP 端口，接受多个客户端连接，把收到的指令打印并写进日志文件，收到 quit 指令就优雅退出。用交叉编译传到开发板上，配成 systemd 服务开机自启。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/08-%E5%B5%8C%E5%85%A5%E5%BC%8FLinux/02-%E5%BA%94%E7%94%A8%E5%B1%82%E5%BC%80%E5%8F%91.md",
      "localUrl": "content/doc-02-7a5ee2c80b23.html"
    },
    "docs/08-嵌入式Linux/03-驱动开发.md": {
      "doc": "docs/08-嵌入式Linux/03-驱动开发.md",
      "title": "8.3 驱动开发",
      "number": "8.3",
      "name": "驱动开发",
      "summary": "能独立写出并调试一个字符设备驱动模块，用设备树描述一个新接的 I2C 或 SPI 器件，让应用层通过 /dev 节点或 sysfs 节点读到数据；驱动加载失败时，能通过 dmesg 和 Oops 信息判断是版本不匹配、设备树没匹配上、还是代码本身有问题。",
      "positions": "嵌入式 Linux 驱动开发工程师 · BSP 工程师 · 芯片原厂软件工程师",
      "practice": "在现成的开发板上挑一个已经能用但你不理解的驱动，把它的源码通读一遍，对照设备树节点和原理图，在 probe 函数里加一条打印，重新编译加载，用 dmesg 确认它确实被执行到了。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/08-%E5%B5%8C%E5%85%A5%E5%BC%8FLinux/03-%E9%A9%B1%E5%8A%A8%E5%BC%80%E5%8F%91.md",
      "localUrl": "content/doc-03-5f9a4d1e0417.html"
    },
    "docs/08-嵌入式Linux/04-系统移植与构建.md": {
      "doc": "docs/08-嵌入式Linux/04-系统移植与构建.md",
      "title": "8.4 系统移植与构建",
      "number": "8.4",
      "name": "系统移植与构建",
      "summary": "能说清楚一块开发板从上电到应用服务跑起来，中间经过了哪几个阶段、每个阶段由谁负责；能用厂商 SDK 独立完成一次\"改设备树、重编内核、重新打包镜像、烧到板子上、从串口看到启动日志\"的完整流程，并在启动卡住时判断出卡在哪一段。",
      "positions": "BSP 工程师 · 嵌入式系统工程师 · 芯片原厂软件工程师",
      "practice": "拿一块有完整 SDK 的开发板，把它的内核配置打开，试着关掉一个你确定用不到的功能（比如某类文件系统），重新编译并烧写，对比内核镜像大小和启动时间的变化。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/08-%E5%B5%8C%E5%85%A5%E5%BC%8FLinux/04-%E7%B3%BB%E7%BB%9F%E7%A7%BB%E6%A4%8D%E4%B8%8E%E6%9E%84%E5%BB%BA.md",
      "localUrl": "content/doc-04-57e0c40793e4.html"
    },
    "docs/08-嵌入式Linux/05-实时Linux与性能调优.md": {
      "doc": "docs/08-嵌入式Linux/05-实时Linux与性能调优.md",
      "title": "8.5 实时 Linux 与性能调优",
      "number": "8.5",
      "name": "实时 Linux 与性能调优",
      "summary": "能说清楚标准 Linux 为什么不是硬实时、延迟从哪里来；能在板子上用工具测出实际的最坏延迟，判断它是否满足你的控制周期要求；如果不能满足，能给出三种可选方案并说明各自的代价。",
      "positions": "机器人软件工程师 · 运动控制算法工程师 · 边缘计算系统工程师",
      "practice": "在开发板上跑一个周期性任务，用高精度时钟记录每次循环的抖动，跑十分钟，看最坏值和平均值差多少。这个数字就是你这块板子的真实实时能力，比任何规格书都可信。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/08-%E5%B5%8C%E5%85%A5%E5%BC%8FLinux/05-%E5%AE%9E%E6%97%B6Linux%E4%B8%8E%E6%80%A7%E8%83%BD%E8%B0%83%E4%BC%98.md",
      "localUrl": "content/doc-05-linux-a6ab4ec5833e.html"
    },
    "docs/08-嵌入式Linux/06-视觉与多媒体.md": {
      "doc": "docs/08-嵌入式Linux/06-视觉与多媒体.md",
      "title": "8.6 视觉与多媒体",
      "number": "8.6",
      "name": "视觉与多媒体",
      "summary": "能在开发板上用摄像头采集到图像并存成文件，能说清楚采集链路（摄像头接口 → 驱动 → V4L2 → 应用）每一段由谁负责；能判断一个视觉方案里 GPU、VPU、NPU 各自要做什么，并给出一个不吹牛的算力估算。",
      "positions": "机器视觉工程师 · 边缘 AI 部署工程师 · 视频设备软件开发",
      "practice": "在开发板上接一个摄像头，写一个程序把采集到的每帧画面做一次简单处理（比如转灰度、或者调用一个轻量模型做目标检测），统计从采集到出结果的端到端延迟和 CPU 占用。这两个数字会彻底改变你对\"性能\"的理解。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/08-%E5%B5%8C%E5%85%A5%E5%BC%8FLinux/06-%E8%A7%86%E8%A7%89%E4%B8%8E%E5%A4%9A%E5%AA%92%E4%BD%93.md",
      "localUrl": "content/doc-06-b2ead88c3dc5.html"
    },
    "docs/09-FPGA与数字逻辑/01-Verilog与RTL设计.md": {
      "doc": "docs/09-FPGA与数字逻辑/01-Verilog与RTL设计.md",
      "title": "9.1 Verilog 与 RTL 设计",
      "number": "9.1",
      "name": "Verilog 与 RTL 设计",
      "summary": "能说清\"描述电路\"和\"写程序\"的区别，拿到一段 Verilog 能判断它是组合逻辑还是时序逻辑，并能按三段式写出一条状态机。",
      "positions": "FPGA 开发工程师 · 数字 IC 设计工程师 · 硬件工程师（数字方向）",
      "practice": "先别急着写代码，用厂商自带的示例工程跑通\"改一行逻辑 → 综合 → 实现 → 下载 → 看 LED 变化\"这条完整链路，再回头看本篇。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/09-FPGA%E4%B8%8E%E6%95%B0%E5%AD%97%E9%80%BB%E8%BE%91/01-Verilog%E4%B8%8ERTL%E8%AE%BE%E8%AE%A1.md",
      "localUrl": "content/doc-01-verilog-rtl-f676c13a0e96.html"
    },
    "docs/09-FPGA与数字逻辑/02-时序分析与跨时钟域.md": {
      "doc": "docs/09-FPGA与数字逻辑/02-时序分析与跨时钟域.md",
      "title": "9.2 时序分析与跨时钟域",
      "number": "9.2",
      "name": "时序分析与跨时钟域",
      "summary": "能看懂时序报告里 slack 的正负分别意味着什么，能给单比特信号写出两级同步器，能说清多比特信号为什么不能直接打两拍，并会用内嵌逻辑分析仪抓出真实波形。",
      "positions": "FPGA 开发 · 数字 IC 前端与验证 · 嵌入式软硬协同 · 高端仪器与通信设备开发",
      "practice": "在开发板上做一次\"按键跨时钟域\"实验。按键是慢速外部信号，系统时钟假设 50 MHz，先用两级同步器采它，再用内嵌逻辑分析仪同时观察第一级和第二级的输出，抓几十次按键，看看第一级有没有出现过非 0 非 1 的中间态。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/09-FPGA%E4%B8%8E%E6%95%B0%E5%AD%97%E9%80%BB%E8%BE%91/02-%E6%97%B6%E5%BA%8F%E5%88%86%E6%9E%90%E4%B8%8E%E8%B7%A8%E6%97%B6%E9%92%9F%E5%9F%9F.md",
      "localUrl": "content/doc-02-4d5aa919b7e0.html"
    },
    "docs/09-FPGA与数字逻辑/03-接口IP与软硬协同.md": {
      "doc": "docs/09-FPGA与数字逻辑/03-接口IP与软硬协同.md",
      "title": "9.3 接口 IP 与软硬协同",
      "number": "9.3",
      "name": "接口 IP 与软硬协同",
      "summary": "知道 FPGA 项目里哪些部分该自己写、哪些该用 IP 核，能说清 AXI 总线的作用和 ARM+FPGA 异构架构的分工",
      "positions": "FPGA 工程师 · 数字逻辑工程师 · 芯片验证工程师 · 异构计算工程师 · 高端仪器工程师",
      "practice": "在一个 FPGA 工程里调用一个厂商提供的 IP 核（比如 FIFO 或 BRAM），再把它的接口接到你自己写的模块上，体会\"接口不匹配\"是怎么调试的",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/09-FPGA%E4%B8%8E%E6%95%B0%E5%AD%97%E9%80%BB%E8%BE%91/03-%E6%8E%A5%E5%8F%A3IP%E4%B8%8E%E8%BD%AF%E7%A1%AC%E5%8D%8F%E5%90%8C.md",
      "localUrl": "content/doc-03-ip-197dfe9d2b0e.html"
    },
    "docs/10-硬件电路与PCB/01-电路与电子技术基础.md": {
      "doc": "docs/10-硬件电路与PCB/01-电路与电子技术基础.md",
      "title": "10.1 电路与电子技术基础",
      "number": "10.1",
      "name": "电路与电子技术基础",
      "summary": "能看懂一张常见的 MCU 最小系统原理图，说清每个元件为什么在那里；面对一个异常波形，能判断问题出在供电、驱动还是信号链上。",
      "positions": "嵌入式硬件 · 硬件测试与验证 · 电源 · 全栈（软硬协同）",
      "practice": "找一份开源开发板的原理图（比如 STM32 最小系统板），逐个元件问自己\"能不能删掉\"。删不掉的，写清楚它防的是什么问题。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/10-%E7%A1%AC%E4%BB%B6%E7%94%B5%E8%B7%AF%E4%B8%8EPCB/01-%E7%94%B5%E8%B7%AF%E4%B8%8E%E7%94%B5%E5%AD%90%E6%8A%80%E6%9C%AF%E5%9F%BA%E7%A1%80.md",
      "localUrl": "content/doc-01-cf326f10b748.html"
    },
    "docs/12-工程素养与交付/02-数据手册阅读方法.md": {
      "doc": "docs/12-工程素养与交付/02-数据手册阅读方法.md",
      "title": "12.2 数据手册阅读方法",
      "number": "12.2",
      "name": "数据手册阅读方法",
      "summary": "拿到一颗没接触过的芯片，能在一小时内找到你需要的信息并着手写驱动，而不是从头读到尾",
      "positions": "MCU 驱动/BSP 工程师 · 硬件工程师 · 嵌入式软件工程师 · 全部硬件相关岗位",
      "practice": "随便挑一颗你没用过的传感器芯片，只读数据手册（不看任何例程），把它的初始化序列、读数据的流程和地址写出来，然后再去对照官方例程验证",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/12-%E5%B7%A5%E7%A8%8B%E7%B4%A0%E5%85%BB%E4%B8%8E%E4%BA%A4%E4%BB%98/02-%E6%95%B0%E6%8D%AE%E6%89%8B%E5%86%8C%E9%98%85%E8%AF%BB%E6%96%B9%E6%B3%95.md",
      "localUrl": "content/doc-02-9a7876602a02.html"
    },
    "docs/10-硬件电路与PCB/02-原理图与PCB设计.md": {
      "doc": "docs/10-硬件电路与PCB/02-原理图与PCB设计.md",
      "title": "10.2 原理图与 PCB 设计",
      "number": "10.2",
      "name": "原理图与 PCB 设计",
      "summary": "能独立完成一块两层板的原理图和 PCB 设计，知道布局布线的基本规则和常见错误",
      "positions": "硬件工程师 · 嵌入式软件工程师（需要自己做板时）· 电源工程师",
      "practice": "把你做过的某个模块（比如一块最小系统板或一个传感器转接板）从原理图开始画一遍，导出 Gerber 打样，焊出来点亮",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/10-%E7%A1%AC%E4%BB%B6%E7%94%B5%E8%B7%AF%E4%B8%8EPCB/02-%E5%8E%9F%E7%90%86%E5%9B%BE%E4%B8%8EPCB%E8%AE%BE%E8%AE%A1.md",
      "localUrl": "content/doc-02-pcb-76a01320981c.html"
    },
    "docs/10-硬件电路与PCB/04-焊接与返修.md": {
      "doc": "docs/10-硬件电路与PCB/04-焊接与返修.md",
      "title": "10.4 焊接与返修",
      "number": "10.4",
      "name": "焊接与返修",
      "summary": "能手工焊接常见的贴片和插件元件，能判断并处理虚焊、短路、立碑这些常见焊接缺陷",
      "positions": "硬件工程师 · 嵌入式软件工程师（开发阶段要自己改板）",
      "practice": "找一块废板和一堆元件，练三种封装：0805 电阻、LQFP 芯片、QFN 芯片（QFN 用钢网印锡膏加风枪，不是拿烙铁逐个引脚焊）。练到能焊 QFN 不连锡，你的手工能力就够用了",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/10-%E7%A1%AC%E4%BB%B6%E7%94%B5%E8%B7%AF%E4%B8%8EPCB/04-%E7%84%8A%E6%8E%A5%E4%B8%8E%E8%BF%94%E4%BF%AE.md",
      "localUrl": "content/doc-04-d31612e56fb8.html"
    },
    "docs/10-硬件电路与PCB/05-信号完整性与EMC.md": {
      "doc": "docs/10-硬件电路与PCB/05-信号完整性与EMC.md",
      "title": "10.5 信号完整性与 EMC",
      "number": "10.5",
      "name": "信号完整性与 EMC",
      "summary": "拿到一块出问题的板子，能按\"电源 — 地 — 回流路径 — 耦合路径\"的顺序排查，而不是换元件碰运气；能判断某个接口在什么条件下必须按传输线处理。",
      "positions": "嵌入式硬件工程师 · 硬件测试与验证工程师 · 电源工程师 · 电机控制工程师",
      "practice": "用手上的开发板，用示波器测一路 SPI 时钟或晶振的上升时间和过冲量，量出这条走线的长度，算一算它算不算传输线，再对照本篇判断这条线有没有风险。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/10-%E7%A1%AC%E4%BB%B6%E7%94%B5%E8%B7%AF%E4%B8%8EPCB/05-%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7%E4%B8%8EEMC.md",
      "localUrl": "content/doc-05-emc-7f5e9ea3235d.html"
    },
    "docs/10-硬件电路与PCB/06-打样量产与国产替代.md": {
      "doc": "docs/10-硬件电路与PCB/06-打样量产与国产替代.md",
      "title": "10.6 打样量产与国产替代",
      "number": "10.6",
      "name": "打样量产与国产替代",
      "summary": "能说清一块板从\"打样\"走到\"量产\"中间要过哪些关，能整理出一份可以直接交给贴片厂的 BOM，并能对一个国产替代型号给出有依据、标明了不确定项的评估结论。",
      "positions": "嵌入式硬件 · 硬件测试与验证 · 全栈/小团队技术负责人 · 需要对接供应链的研发岗",
      "practice": "挑一块你熟悉的板子，把它的 BOM 按\"位号—料号—封装—关键参数—替代料—供货状态\"六个字段整理成一张表，再挑其中一颗芯片，找出一个国产同类并列出迁移需要重新验证的清单。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/10-%E7%A1%AC%E4%BB%B6%E7%94%B5%E8%B7%AF%E4%B8%8EPCB/06-%E6%89%93%E6%A0%B7%E9%87%8F%E4%BA%A7%E4%B8%8E%E5%9B%BD%E4%BA%A7%E6%9B%BF%E4%BB%A3.md",
      "localUrl": "content/doc-06-b3a748cb854d.html"
    },
    "docs/12-工程素养与交付/05-生产交付与BOM管理.md": {
      "doc": "docs/12-工程素养与交付/05-生产交付与BOM管理.md",
      "title": "12.5 生产交付与 BOM 管理",
      "number": "12.5",
      "name": "生产交付与 BOM 管理",
      "summary": "知道一个产品从\"我桌上这块能跑的板子\"到\"一千台出货\"之间要经过哪些环节，以及软件工程师在其中要配合做什么",
      "positions": "嵌入式软件工程师 · 硬件工程师 · 产品工程师 · 测试工程师 · 项目负责人",
      "practice": "给你的项目整理一份 BOM 表（型号、封装、数量、单价、供应商、是否常用料），并把所有需要写入的\"一机一参数\"（序列号、密钥、校准值）列出来，设计一个写入方案",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/12-%E5%B7%A5%E7%A8%8B%E7%B4%A0%E5%85%BB%E4%B8%8E%E4%BA%A4%E4%BB%98/05-%E7%94%9F%E4%BA%A7%E4%BA%A4%E4%BB%98%E4%B8%8EBOM%E7%AE%A1%E7%90%86.md",
      "localUrl": "content/doc-05-bom-3821ed268e5d.html"
    },
    "docs/11-工具仪器与仿真/01-测量仪器.md": {
      "doc": "docs/11-工具仪器与仿真/01-测量仪器.md",
      "title": "11.1 测量仪器",
      "number": "11.1",
      "name": "测量仪器",
      "summary": "能独立用万用表判断通断与短路，用逻辑分析仪抓出一段串口/I2C 数据并指出时序错在哪，用示波器正确测出电源纹波。",
      "positions": "嵌入式硬件 · 嵌入式软件（MCU 方向） · 硬件测试与验证 · 电机控制",
      "practice": "拿一块现成的开发板，用逻辑分析仪抓一次串口输出，把波特率、数据位、校验位都读出来，再故意把波特率改成不匹配的值，看波形变成什么样。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/11-%E5%B7%A5%E5%85%B7%E4%BB%AA%E5%99%A8%E4%B8%8E%E4%BB%BF%E7%9C%9F/01-%E6%B5%8B%E9%87%8F%E4%BB%AA%E5%99%A8.md",
      "localUrl": "content/doc-01-994fbbc92d0c.html"
    },
    "docs/11-工具仪器与仿真/02-调试器与烧录工具.md": {
      "doc": "docs/11-工具仪器与仿真/02-调试器与烧录工具.md",
      "title": "11.2 调试器与烧录工具",
      "number": "11.2",
      "name": "调试器与烧录工具",
      "summary": "能独立接好一个调试器完成断点、单步、变量监视和调用栈回溯，遇到\"连不上芯片\"能按清单把原因定位出来。",
      "positions": "MCU 软件 · 嵌入式硬件 · 驱动/BSP · 硬件测试与验证 · 全栈/机器人",
      "practice": "用 ST-Link 或 DAP-Link 连上一块开发板，故意把 SWD 两个引脚配置成普通 GPIO 输出，亲身体会一次\"连不上\"，再按本篇的清单把它救回来。",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/11-%E5%B7%A5%E5%85%B7%E4%BB%AA%E5%99%A8%E4%B8%8E%E4%BB%BF%E7%9C%9F/02-%E8%B0%83%E8%AF%95%E5%99%A8%E4%B8%8E%E7%83%A7%E5%BD%95%E5%B7%A5%E5%85%B7.md",
      "localUrl": "content/doc-02-4684cea62710.html"
    },
    "docs/11-工具仪器与仿真/03-电路与系统仿真.md": {
      "doc": "docs/11-工具仪器与仿真/03-电路与系统仿真.md",
      "title": "11.3 电路与系统仿真",
      "number": "11.3",
      "name": "电路与系统仿真",
      "summary": "能用仿真工具验证电路和算法，并知道仿真的结论在什么情况下可信、什么情况下不可信",
      "positions": "硬件工程师 · 电源工程师 · 电机控制工程师 · 嵌入式软件工程师",
      "practice": "用 LTspice 或类似工具仿真一个 RC 低通滤波器，扫一遍频响曲线，再实际搭出来用示波器测一次，对比两者的差异",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/11-%E5%B7%A5%E5%85%B7%E4%BB%AA%E5%99%A8%E4%B8%8E%E4%BB%BF%E7%9C%9F/03-%E7%94%B5%E8%B7%AF%E4%B8%8E%E7%B3%BB%E7%BB%9F%E4%BB%BF%E7%9C%9F.md",
      "localUrl": "content/doc-03-d4124220519e.html"
    },
    "docs/11-工具仪器与仿真/04-上位机与工具开发.md": {
      "doc": "docs/11-工具仪器与仿真/04-上位机与工具开发.md",
      "title": "11.4 上位机与工具开发",
      "number": "11.4",
      "name": "上位机与工具开发",
      "summary": "能独立写一个上位机工具（串口调试、数据可视化、参数配置），知道什么时候该自己写工具、什么时候用现成的",
      "positions": "嵌入式软件工程师（MCU 方向） · 通信与物联网工程师 · 硬件测试/验证工程师 · 电机控制工程师",
      "practice": "给你自己的项目写一个上位机：通过串口收数据、画成曲线、能下发参数，界面丑一点没关系，能用就行",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/11-%E5%B7%A5%E5%85%B7%E4%BB%AA%E5%99%A8%E4%B8%8E%E4%BB%BF%E7%9C%9F/04-%E4%B8%8A%E4%BD%8D%E6%9C%BA%E4%B8%8E%E5%B7%A5%E5%85%B7%E5%BC%80%E5%8F%91.md",
      "localUrl": "content/doc-04-3c2c34a3bff3.html"
    },
    "docs/12-工程素养与交付/01-需求分析与方案选型.md": {
      "doc": "docs/12-工程素养与交付/01-需求分析与方案选型.md",
      "title": "12.1 需求分析与方案选型",
      "number": "12.1",
      "name": "需求分析与方案选型",
      "summary": "拿到一个模糊的需求时，能把它拆成可执行的技术指标，并据此做出有理有据的方案选择（而不是\"我会什么就用什么\"）",
      "positions": "嵌入式软件工程师 · 系统工程师 · 硬件工程师 · 项目负责人 · 方案公司工程师",
      "practice": "把你手上正在做或想做的项目，写一份一页纸的需求文档：功能清单、性能指标、成本上限、时间约束，然后列出至少两个可选方案并说明你选哪个、为什么",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/12-%E5%B7%A5%E7%A8%8B%E7%B4%A0%E5%85%BB%E4%B8%8E%E4%BA%A4%E4%BB%98/01-%E9%9C%80%E6%B1%82%E5%88%86%E6%9E%90%E4%B8%8E%E6%96%B9%E6%A1%88%E9%80%89%E5%9E%8B.md",
      "localUrl": "content/doc-01-2f50c1a351af.html"
    },
    "docs/12-工程素养与交付/03-文档·评审·版本发布.md": {
      "doc": "docs/12-工程素养与交付/03-文档·评审·版本发布.md",
      "title": "12.3 文档、评审与版本发布",
      "number": "12.3",
      "name": "文档、评审与版本发布",
      "summary": "知道一个嵌入式项目该产出哪些文档、评审该怎么开、版本该怎么发，并能说清\"没有文档的项目\"会付出什么代价",
      "positions": "嵌入式软件工程师 · 系统工程师 · 项目负责人 · 汽车电子工程师 · 医疗设备软件工程师",
      "practice": "给你的项目补三份文档：一份接口说明（模块对外提供什么）、一份版本记录（每个版本改了什么）、一份问题清单（发现的问题和解决状态）",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/12-%E5%B7%A5%E7%A8%8B%E7%B4%A0%E5%85%BB%E4%B8%8E%E4%BA%A4%E4%BB%98/03-%E6%96%87%E6%A1%A3%C2%B7%E8%AF%84%E5%AE%A1%C2%B7%E7%89%88%E6%9C%AC%E5%8F%91%E5%B8%83.md",
      "localUrl": "content/doc-03-0651408bd273.html"
    },
    "docs/12-工程素养与交付/04-功能安全与可靠性.md": {
      "doc": "docs/12-工程素养与交付/04-功能安全与可靠性.md",
      "title": "12.4 功能安全与可靠性",
      "number": "12.4",
      "name": "功能安全与可靠性",
      "summary": "知道功能安全解决什么问题、ISO 26262 与 IEC 61508 的大致框架，能说出让你的产品更可靠的几类具体手段",
      "positions": "汽车电子工程师 · 医疗设备软件工程师 · 工业控制工程师 · 功能安全工程师",
      "practice": "给你的项目做一份简易 FMEA 表：列出 5 个可能的失效模式、各自的后果、严重程度、现有措施和补救措施",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/12-%E5%B7%A5%E7%A8%8B%E7%B4%A0%E5%85%BB%E4%B8%8E%E4%BA%A4%E4%BB%98/04-%E5%8A%9F%E8%83%BD%E5%AE%89%E5%85%A8%E4%B8%8E%E5%8F%AF%E9%9D%A0%E6%80%A7.md",
      "localUrl": "content/doc-04-a6aa12388ac3.html"
    },
    "docs/13-学习路线与项目实战/02-项目实战阶梯.md": {
      "doc": "docs/13-学习路线与项目实战/02-项目实战阶梯.md",
      "title": "13.2 项目实战阶梯",
      "number": "13.2",
      "name": "项目实战阶梯",
      "summary": "知道该做什么项目、按什么顺序做、每个项目要练到什么程度才算过关",
      "positions": "全部（项目经历是所有岗位的共同硬通货）",
      "practice": "从本篇挑选一个高于你当前水平一级的项目立刻开始，不要等到\"学完再做\"",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/13-%E5%AD%A6%E4%B9%A0%E8%B7%AF%E7%BA%BF%E4%B8%8E%E9%A1%B9%E7%9B%AE%E5%AE%9E%E6%88%98/02-%E9%A1%B9%E7%9B%AE%E5%AE%9E%E6%88%98%E9%98%B6%E6%A2%AF.md",
      "localUrl": "content/doc-02-0c626553614f.html"
    },
    "docs/13-学习路线与项目实战/03-资源地图.md": {
      "doc": "docs/13-学习路线与项目实战/03-资源地图.md",
      "title": "13.3 资源地图",
      "number": "13.3",
      "name": "资源地图",
      "summary": "知道遇到问题时该去哪里找答案，不再只会\"百度一下\"",
      "positions": "全部",
      "practice": "从本篇里挑两个你还没用过的资源（比如某个芯片厂商的官方论坛和某个开源项目），注册并实际翻阅一次",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/13-%E5%AD%A6%E4%B9%A0%E8%B7%AF%E7%BA%BF%E4%B8%8E%E9%A1%B9%E7%9B%AE%E5%AE%9E%E6%88%98/03-%E8%B5%84%E6%BA%90%E5%9C%B0%E5%9B%BE.md",
      "localUrl": "content/doc-03-46e372250e0d.html"
    },
    "docs/13-学习路线与项目实战/04-求职准备.md": {
      "doc": "docs/13-学习路线与项目实战/04-求职准备.md",
      "title": "13.4 求职准备",
      "number": "13.4",
      "name": "求职准备",
      "summary": "清楚自己该投哪些岗位、简历该怎么写、面试会被问什么、以及怎么回答才显得\"做过\"而不是\"背过\"",
      "positions": "全部",
      "practice": "按本篇的模板重写你的简历，把每一条项目经历都改写成\"做了什么 + 用了什么技术 + 遇到什么问题 + 怎么解决 + 结果如何\"",
      "url": "https://github.com/vow0328/embedded-learning-guide/blob/master/docs/13-%E5%AD%A6%E4%B9%A0%E8%B7%AF%E7%BA%BF%E4%B8%8E%E9%A1%B9%E7%9B%AE%E5%AE%9E%E6%88%98/04-%E6%B1%82%E8%81%8C%E5%87%86%E5%A4%87.md",
      "localUrl": "content/doc-04-e3cc1633991a.html"
    }
  },
  "edges": [
    {
      "from": "control-basics",
      "to": "algorithms-overview",
      "type": "related"
    },
    {
      "from": "control-basics",
      "to": "power-design",
      "type": "related"
    },
    {
      "from": "control-basics",
      "to": "filtering",
      "type": "related"
    },
    {
      "from": "control-basics",
      "to": "linux-realtime",
      "type": "related"
    },
    {
      "from": "control-basics",
      "to": "simulation",
      "type": "related"
    },
    {
      "from": "filtering",
      "to": "attitude-fusion",
      "type": "prereq"
    },
    {
      "from": "circuit-basics",
      "to": "power-topology",
      "type": "prereq"
    },
    {
      "from": "power-topology",
      "to": "power-design",
      "type": "prereq"
    },
    {
      "from": "control-basics",
      "to": "pid",
      "type": "prereq"
    },
    {
      "from": "pid",
      "to": "digital-power",
      "type": "prereq"
    },
    {
      "from": "power-topology",
      "to": "digital-power",
      "type": "prereq"
    },
    {
      "from": "adc",
      "to": "digital-power",
      "type": "prereq"
    },
    {
      "from": "timers",
      "to": "digital-power",
      "type": "prereq"
    },
    {
      "from": "filtering",
      "to": "digital-power",
      "type": "prereq"
    },
    {
      "from": "simulation",
      "to": "digital-power",
      "type": "prereq"
    },
    {
      "from": "pid",
      "to": "grid-pll",
      "type": "prereq"
    },
    {
      "from": "digital-power",
      "to": "grid-pll",
      "type": "related"
    },
    {
      "from": "role-map",
      "to": "learning-path",
      "type": "related"
    },
    {
      "from": "learning-path",
      "to": "project-ladder",
      "type": "related"
    },
    {
      "from": "learning-path",
      "to": "resource-map",
      "type": "related"
    },
    {
      "from": "learning-path",
      "to": "glossary",
      "type": "related"
    },
    {
      "from": "resource-map",
      "to": "glossary",
      "type": "related"
    },
    {
      "from": "role-map",
      "to": "job-prep",
      "type": "related"
    },
    {
      "from": "role-map",
      "to": "project-ladder",
      "type": "related"
    },
    {
      "from": "learning-path",
      "to": "job-prep",
      "type": "related"
    },
    {
      "from": "resource-map",
      "to": "project-ladder",
      "type": "related"
    },
    {
      "from": "resource-map",
      "to": "job-prep",
      "type": "related"
    },
    {
      "from": "resource-map",
      "to": "mcu-selection",
      "type": "related"
    },
    {
      "from": "project-ladder",
      "to": "git",
      "type": "related"
    },
    {
      "from": "project-ladder",
      "to": "docs-review",
      "type": "related"
    },
    {
      "from": "project-ladder",
      "to": "job-prep",
      "type": "related"
    },
    {
      "from": "requirements",
      "to": "project-ladder",
      "type": "related"
    },
    {
      "from": "docs-review",
      "to": "job-prep",
      "type": "related"
    },
    {
      "from": "c-lang",
      "to": "pointers",
      "type": "prereq"
    },
    {
      "from": "c-lang",
      "to": "data-structures",
      "type": "related"
    },
    {
      "from": "c-lang",
      "to": "build-system",
      "type": "related"
    },
    {
      "from": "c-lang",
      "to": "gpio",
      "type": "related"
    },
    {
      "from": "c-lang",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "pointers",
      "to": "memory-layout",
      "type": "prereq"
    },
    {
      "from": "pointers",
      "to": "data-structures",
      "type": "related"
    },
    {
      "from": "memory-layout",
      "to": "build-system",
      "type": "related"
    },
    {
      "from": "memory-layout",
      "to": "computer-org",
      "type": "related"
    },
    {
      "from": "memory-layout",
      "to": "flash",
      "type": "related"
    },
    {
      "from": "memory-layout",
      "to": "bootloader",
      "type": "related"
    },
    {
      "from": "memory-layout",
      "to": "rtos-basics",
      "type": "related"
    },
    {
      "from": "memory-layout",
      "to": "debugging",
      "type": "related"
    },
    {
      "from": "data-structures",
      "to": "code-architecture",
      "type": "related"
    },
    {
      "from": "data-structures",
      "to": "protocol-stack",
      "type": "related"
    },
    {
      "from": "data-structures",
      "to": "data-processing",
      "type": "related"
    },
    {
      "from": "data-structures",
      "to": "rtos-sync",
      "type": "related"
    },
    {
      "from": "computer-org",
      "to": "cortex-m",
      "type": "related"
    },
    {
      "from": "computer-org",
      "to": "interrupts",
      "type": "related"
    },
    {
      "from": "computer-org",
      "to": "rtos-basics",
      "type": "related"
    },
    {
      "from": "computer-org",
      "to": "linux-env",
      "type": "related"
    },
    {
      "from": "computer-org",
      "to": "rtos-sync",
      "type": "related"
    },
    {
      "from": "computer-org",
      "to": "linux-realtime",
      "type": "related"
    },
    {
      "from": "git",
      "to": "build-system",
      "type": "related"
    },
    {
      "from": "git",
      "to": "code-quality",
      "type": "related"
    },
    {
      "from": "git",
      "to": "docs-review",
      "type": "related"
    },
    {
      "from": "git",
      "to": "testing",
      "type": "related"
    },
    {
      "from": "build-system",
      "to": "bootloader",
      "type": "related"
    },
    {
      "from": "build-system",
      "to": "debugger",
      "type": "related"
    },
    {
      "from": "build-system",
      "to": "linux-env",
      "type": "related"
    },
    {
      "from": "build-system",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "build-system",
      "to": "linux-port",
      "type": "related"
    },
    {
      "from": "code-architecture",
      "to": "code-quality",
      "type": "related"
    },
    {
      "from": "code-architecture",
      "to": "rtos-basics",
      "type": "related"
    },
    {
      "from": "code-quality",
      "to": "testing",
      "type": "related"
    },
    {
      "from": "code-quality",
      "to": "debugging",
      "type": "related"
    },
    {
      "from": "code-quality",
      "to": "docs-review",
      "type": "related"
    },
    {
      "from": "code-quality",
      "to": "functional-safety",
      "type": "related"
    },
    {
      "from": "debugging",
      "to": "testing",
      "type": "related"
    },
    {
      "from": "debugging",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "debugging",
      "to": "debugger",
      "type": "related"
    },
    {
      "from": "debugging",
      "to": "interrupts",
      "type": "related"
    },
    {
      "from": "debugging",
      "to": "rtos-pitfalls",
      "type": "related"
    },
    {
      "from": "debugging",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "testing",
      "to": "functional-safety",
      "type": "related"
    },
    {
      "from": "testing",
      "to": "simulation",
      "type": "related"
    },
    {
      "from": "testing",
      "to": "host-tool",
      "type": "related"
    },
    {
      "from": "testing",
      "to": "requirements",
      "type": "related"
    },
    {
      "from": "mcu-selection",
      "to": "cortex-m",
      "type": "related"
    },
    {
      "from": "mcu-selection",
      "to": "gpio",
      "type": "related"
    },
    {
      "from": "mcu-selection",
      "to": "datasheet",
      "type": "related"
    },
    {
      "from": "mcu-selection",
      "to": "requirements",
      "type": "related"
    },
    {
      "from": "mcu-selection",
      "to": "debugger",
      "type": "related"
    },
    {
      "from": "mcu-selection",
      "to": "wireless",
      "type": "related"
    },
    {
      "from": "mcu-selection",
      "to": "rtos-selection",
      "type": "related"
    },
    {
      "from": "cortex-m",
      "to": "interrupts",
      "type": "related"
    },
    {
      "from": "cortex-m",
      "to": "bootloader",
      "type": "related"
    },
    {
      "from": "cortex-m",
      "to": "debugger",
      "type": "related"
    },
    {
      "from": "cortex-m",
      "to": "freertos",
      "type": "related"
    },
    {
      "from": "gpio",
      "to": "interrupts",
      "type": "related"
    },
    {
      "from": "gpio",
      "to": "timers",
      "type": "related"
    },
    {
      "from": "gpio",
      "to": "adc",
      "type": "related"
    },
    {
      "from": "gpio",
      "to": "uart",
      "type": "related"
    },
    {
      "from": "gpio",
      "to": "i2c",
      "type": "related"
    },
    {
      "from": "gpio",
      "to": "spi",
      "type": "related"
    },
    {
      "from": "gpio",
      "to": "motor-driver",
      "type": "related"
    },
    {
      "from": "gpio",
      "to": "circuit-basics",
      "type": "related"
    },
    {
      "from": "gpio",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "interrupts",
      "to": "rtos-basics",
      "type": "related"
    },
    {
      "from": "interrupts",
      "to": "dma",
      "type": "related"
    },
    {
      "from": "interrupts",
      "to": "timers",
      "type": "related"
    },
    {
      "from": "interrupts",
      "to": "uart",
      "type": "related"
    },
    {
      "from": "interrupts",
      "to": "rtos-sync",
      "type": "related"
    },
    {
      "from": "interrupts",
      "to": "rtos-pitfalls",
      "type": "related"
    },
    {
      "from": "interrupts",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "dma",
      "to": "adc",
      "type": "related"
    },
    {
      "from": "dma",
      "to": "uart",
      "type": "related"
    },
    {
      "from": "dma",
      "to": "spi",
      "type": "related"
    },
    {
      "from": "dma",
      "to": "position-sensing",
      "type": "related"
    },
    {
      "from": "dma",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "dma",
      "to": "linux-media",
      "type": "related"
    },
    {
      "from": "dma",
      "to": "fpga-ip",
      "type": "related"
    },
    {
      "from": "timers",
      "to": "adc",
      "type": "related"
    },
    {
      "from": "timers",
      "to": "motor-driver",
      "type": "related"
    },
    {
      "from": "timers",
      "to": "motor-control",
      "type": "related"
    },
    {
      "from": "timers",
      "to": "position-sensing",
      "type": "related"
    },
    {
      "from": "timers",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "timers",
      "to": "rtos-basics",
      "type": "related"
    },
    {
      "from": "adc",
      "to": "position-sensing",
      "type": "related"
    },
    {
      "from": "adc",
      "to": "motor-control",
      "type": "related"
    },
    {
      "from": "adc",
      "to": "filtering",
      "type": "related"
    },
    {
      "from": "adc",
      "to": "data-processing",
      "type": "related"
    },
    {
      "from": "adc",
      "to": "circuit-basics",
      "type": "related"
    },
    {
      "from": "flash",
      "to": "bootloader",
      "type": "related"
    },
    {
      "from": "flash",
      "to": "spi",
      "type": "related"
    },
    {
      "from": "flash",
      "to": "linux-port",
      "type": "related"
    },
    {
      "from": "bootloader",
      "to": "linux-port",
      "type": "related"
    },
    {
      "from": "bootloader",
      "to": "debugger",
      "type": "related"
    },
    {
      "from": "bootloader",
      "to": "uart",
      "type": "related"
    },
    {
      "from": "bootloader",
      "to": "security",
      "type": "related"
    },
    {
      "from": "bootloader",
      "to": "functional-safety",
      "type": "related"
    },
    {
      "from": "uart",
      "to": "rs485",
      "type": "related"
    },
    {
      "from": "uart",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "uart",
      "to": "host-tool",
      "type": "related"
    },
    {
      "from": "uart",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "uart",
      "to": "debugging",
      "type": "related"
    },
    {
      "from": "uart",
      "to": "wireless",
      "type": "related"
    },
    {
      "from": "i2c",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "i2c",
      "to": "spi",
      "type": "related"
    },
    {
      "from": "i2c",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "i2c",
      "to": "position-sensing",
      "type": "related"
    },
    {
      "from": "i2c",
      "to": "linux-media",
      "type": "related"
    },
    {
      "from": "i2c",
      "to": "circuit-basics",
      "type": "related"
    },
    {
      "from": "spi",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "spi",
      "to": "linux-media",
      "type": "related"
    },
    {
      "from": "spi",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "spi",
      "to": "position-sensing",
      "type": "related"
    },
    {
      "from": "spi",
      "to": "fpga-ip",
      "type": "related"
    },
    {
      "from": "can",
      "to": "motor-control",
      "type": "related"
    },
    {
      "from": "can",
      "to": "rs485",
      "type": "related"
    },
    {
      "from": "can",
      "to": "protocol-stack",
      "type": "related"
    },
    {
      "from": "can",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "can",
      "to": "circuit-basics",
      "type": "related"
    },
    {
      "from": "can",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "can",
      "to": "modular-actuator",
      "type": "related"
    },
    {
      "from": "rs485",
      "to": "protocol-stack",
      "type": "related"
    },
    {
      "from": "rs485",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "rs485",
      "to": "circuit-basics",
      "type": "related"
    },
    {
      "from": "tcpip",
      "to": "mqtt",
      "type": "prereq"
    },
    {
      "from": "tcpip",
      "to": "security",
      "type": "related"
    },
    {
      "from": "tcpip",
      "to": "protocol-stack",
      "type": "related"
    },
    {
      "from": "tcpip",
      "to": "linux-app",
      "type": "related"
    },
    {
      "from": "tcpip",
      "to": "wireless",
      "type": "related"
    },
    {
      "from": "wireless",
      "to": "mqtt",
      "type": "related"
    },
    {
      "from": "wireless",
      "to": "security",
      "type": "related"
    },
    {
      "from": "wireless",
      "to": "power-design",
      "type": "related"
    },
    {
      "from": "wireless",
      "to": "emc",
      "type": "related"
    },
    {
      "from": "mqtt",
      "to": "protocol-stack",
      "type": "related"
    },
    {
      "from": "mqtt",
      "to": "security",
      "type": "related"
    },
    {
      "from": "mqtt",
      "to": "linux-app",
      "type": "related"
    },
    {
      "from": "security",
      "to": "linux-port",
      "type": "related"
    },
    {
      "from": "protocol-stack",
      "to": "linux-app",
      "type": "related"
    },
    {
      "from": "protocol-stack",
      "to": "data-processing",
      "type": "related"
    },
    {
      "from": "data-processing",
      "to": "host-tool",
      "type": "related"
    },
    {
      "from": "data-processing",
      "to": "filtering",
      "type": "related"
    },
    {
      "from": "rtos-basics",
      "to": "freertos",
      "type": "prereq"
    },
    {
      "from": "rtos-basics",
      "to": "rtos-pitfalls",
      "type": "related"
    },
    {
      "from": "rtos-basics",
      "to": "rtos-selection",
      "type": "related"
    },
    {
      "from": "rtos-basics",
      "to": "linux-realtime",
      "type": "related"
    },
    {
      "from": "freertos",
      "to": "rtos-sync",
      "type": "related"
    },
    {
      "from": "freertos",
      "to": "rtos-pitfalls",
      "type": "related"
    },
    {
      "from": "freertos",
      "to": "rtos-selection",
      "type": "related"
    },
    {
      "from": "freertos",
      "to": "memory-layout",
      "type": "related"
    },
    {
      "from": "rtos-sync",
      "to": "rtos-pitfalls",
      "type": "related"
    },
    {
      "from": "rtos-sync",
      "to": "linux-realtime",
      "type": "related"
    },
    {
      "from": "rtos-pitfalls",
      "to": "functional-safety",
      "type": "related"
    },
    {
      "from": "rtos-selection",
      "to": "functional-safety",
      "type": "related"
    },
    {
      "from": "algorithms-overview",
      "to": "pid",
      "type": "related"
    },
    {
      "from": "algorithms-overview",
      "to": "filtering",
      "type": "related"
    },
    {
      "from": "algorithms-overview",
      "to": "motion",
      "type": "related"
    },
    {
      "from": "algorithms-overview",
      "to": "advanced-algorithms",
      "type": "related"
    },
    {
      "from": "pid",
      "to": "motor-control",
      "type": "related"
    },
    {
      "from": "pid",
      "to": "filtering",
      "type": "related"
    },
    {
      "from": "pid",
      "to": "motion",
      "type": "related"
    },
    {
      "from": "pid",
      "to": "position-sensing",
      "type": "related"
    },
    {
      "from": "filtering",
      "to": "motion",
      "type": "related"
    },
    {
      "from": "filtering",
      "to": "position-sensing",
      "type": "related"
    },
    {
      "from": "filtering",
      "to": "motor-control",
      "type": "related"
    },
    {
      "from": "filtering",
      "to": "advanced-algorithms",
      "type": "related"
    },
    {
      "from": "motion",
      "to": "motor-control",
      "type": "related"
    },
    {
      "from": "advanced-algorithms",
      "to": "motor-control",
      "type": "related"
    },
    {
      "from": "motor-basics",
      "to": "motor-driver",
      "type": "prereq"
    },
    {
      "from": "motor-basics",
      "to": "motor-control",
      "type": "related"
    },
    {
      "from": "motor-basics",
      "to": "power-design",
      "type": "related"
    },
    {
      "from": "motor-basics",
      "to": "requirements",
      "type": "related"
    },
    {
      "from": "motor-basics",
      "to": "datasheet",
      "type": "related"
    },
    {
      "from": "motor-driver",
      "to": "motor-control",
      "type": "related"
    },
    {
      "from": "motor-driver",
      "to": "position-sensing",
      "type": "related"
    },
    {
      "from": "motor-driver",
      "to": "circuit-basics",
      "type": "related"
    },
    {
      "from": "motor-driver",
      "to": "power-design",
      "type": "related"
    },
    {
      "from": "motor-driver",
      "to": "adc",
      "type": "related"
    },
    {
      "from": "motor-driver",
      "to": "emc",
      "type": "related"
    },
    {
      "from": "motor-driver",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "motor-driver",
      "to": "schematic-pcb",
      "type": "related"
    },
    {
      "from": "position-sensing",
      "to": "motor-control",
      "type": "related"
    },
    {
      "from": "motor-control",
      "to": "modular-actuator",
      "type": "related"
    },
    {
      "from": "motor-control",
      "to": "simulation",
      "type": "related"
    },
    {
      "from": "modular-actuator",
      "to": "motor-driver",
      "type": "related"
    },
    {
      "from": "linux-env",
      "to": "linux-app",
      "type": "related"
    },
    {
      "from": "linux-app",
      "to": "linux-driver",
      "type": "related"
    },
    {
      "from": "linux-app",
      "to": "linux-media",
      "type": "related"
    },
    {
      "from": "linux-app",
      "to": "host-tool",
      "type": "related"
    },
    {
      "from": "linux-driver",
      "to": "linux-port",
      "type": "related"
    },
    {
      "from": "linux-driver",
      "to": "linux-media",
      "type": "related"
    },
    {
      "from": "linux-driver",
      "to": "fpga-ip",
      "type": "related"
    },
    {
      "from": "linux-port",
      "to": "linux-realtime",
      "type": "related"
    },
    {
      "from": "linux-realtime",
      "to": "interrupts",
      "type": "related"
    },
    {
      "from": "verilog",
      "to": "timing",
      "type": "prereq"
    },
    {
      "from": "timing",
      "to": "fpga-ip",
      "type": "related"
    },
    {
      "from": "verilog",
      "to": "circuit-basics",
      "type": "related"
    },
    {
      "from": "verilog",
      "to": "simulation",
      "type": "related"
    },
    {
      "from": "fpga-ip",
      "to": "uart",
      "type": "related"
    },
    {
      "from": "fpga-ip",
      "to": "i2c",
      "type": "related"
    },
    {
      "from": "fpga-ip",
      "to": "simulation",
      "type": "related"
    },
    {
      "from": "circuit-basics",
      "to": "schematic-pcb",
      "type": "prereq"
    },
    {
      "from": "circuit-basics",
      "to": "power-design",
      "type": "prereq"
    },
    {
      "from": "circuit-basics",
      "to": "datasheet",
      "type": "related"
    },
    {
      "from": "circuit-basics",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "circuit-basics",
      "to": "emc",
      "type": "related"
    },
    {
      "from": "circuit-basics",
      "to": "simulation",
      "type": "related"
    },
    {
      "from": "datasheet",
      "to": "schematic-pcb",
      "type": "related"
    },
    {
      "from": "datasheet",
      "to": "requirements",
      "type": "related"
    },
    {
      "from": "datasheet",
      "to": "power-design",
      "type": "related"
    },
    {
      "from": "schematic-pcb",
      "to": "soldering",
      "type": "related"
    },
    {
      "from": "schematic-pcb",
      "to": "production",
      "type": "related"
    },
    {
      "from": "schematic-pcb",
      "to": "emc",
      "type": "related"
    },
    {
      "from": "schematic-pcb",
      "to": "power-design",
      "type": "related"
    },
    {
      "from": "soldering",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "soldering",
      "to": "production",
      "type": "related"
    },
    {
      "from": "power-design",
      "to": "emc",
      "type": "related"
    },
    {
      "from": "power-design",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "emc",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "emc",
      "to": "functional-safety",
      "type": "related"
    },
    {
      "from": "production",
      "to": "docs-review",
      "type": "related"
    },
    {
      "from": "production",
      "to": "measurement",
      "type": "related"
    },
    {
      "from": "host-tool",
      "to": "protocol-stack",
      "type": "related"
    },
    {
      "from": "requirements",
      "to": "docs-review",
      "type": "related"
    },
    {
      "from": "requirements",
      "to": "functional-safety",
      "type": "related"
    },
    {
      "from": "docs-review",
      "to": "testing",
      "type": "related"
    },
    {
      "from": "mcu-peripherals",
      "to": "gpio",
      "type": "prereq"
    },
    {
      "from": "mcu-peripherals",
      "to": "timers",
      "type": "prereq"
    },
    {
      "from": "mcu-peripherals",
      "to": "adc",
      "type": "prereq"
    },
    {
      "from": "mcu-peripherals",
      "to": "dma",
      "type": "prereq"
    },
    {
      "from": "interfaces",
      "to": "uart",
      "type": "prereq"
    },
    {
      "from": "interfaces",
      "to": "i2c",
      "type": "prereq"
    },
    {
      "from": "interfaces",
      "to": "spi",
      "type": "prereq"
    },
    {
      "from": "interfaces",
      "to": "can",
      "type": "prereq"
    },
    {
      "from": "interfaces",
      "to": "rs485",
      "type": "prereq"
    },
    {
      "from": "verilog",
      "to": "fpga-simulation",
      "type": "related"
    },
    {
      "from": "linux-driver",
      "to": "linux-kernel-context",
      "type": "related"
    }
  ]
};
