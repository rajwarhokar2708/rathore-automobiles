export const VEHICLE_SEGMENTS = [
  { id: 'hatchback', name: 'Hatchback', subtitle: 'Swift, i20, Tiago, Baleno' },
  { id: 'sedan', name: 'Sedan', subtitle: 'City, Verna, Dzire, Slavia' },
  { id: 'csuv', name: 'Compact SUV', subtitle: 'Creta, Nexon, Brezza, Seltos' },
  { id: 'fsuv', name: 'Full SUV / 4x4', subtitle: 'Scorpio, Thar, Fortuner, XUV' },
  { id: 'luxury', name: 'Luxury / German', subtitle: 'BMW, Audi, Mercedes' }
];

export const SERVICE_PACKAGES = [
  { id: 'general', name: 'Periodic Full Service', bookingKey: 'General Servicing' },
  { id: 'ac', name: 'Complete AC Servicing', bookingKey: 'AC & Electrical' },
  { id: 'brakes', name: 'Brake Overhaul & Fluid', bookingKey: 'Brake & Suspension' },
  { id: 'diagnostic', name: 'OBD-II Engine Diagnostic', bookingKey: 'Engine Diagnostics' },
  { id: 'paint', name: 'Denting & Painting (per panel)', bookingKey: 'Denting & Painting' }
];

export const PRICING_MATRIX = {
  hatchback: {
    general: {
      price: '₹2,499 - ₹3,499',
      time: '3 – 4 Hours',
      inclusions: [
        'Engine Oil replacement (Synthetic blend)',
        'Oil Filter & Air Filter swap / cleaning',
        'Coolant & Brake fluid top-ups',
        '40-Point vehicle safety inspection',
        'Complimentary exterior wash'
      ]
    },
    ac: {
      price: '₹1,899 - ₹2,499',
      time: '2 – 3 Hours',
      inclusions: [
        'AC Gas recovery & high-grade R134a refill',
        'Condenser coil high pressure cleaning',
        'Cabin AC filter replacement',
        'Cooling performance & vent temperature test',
        'Anti-bacterial ozone cabin fogging'
      ]
    },
    brakes: {
      price: '₹1,499 - ₹2,299',
      time: '2 Hours',
      inclusions: [
        'Front brake pads replacement (OEM)',
        'Rear brake drum / pad cleaning & caliper grease',
        'Brake disc inspection & minor rotor resurfacing',
        'Brake oil bleeding & top-up',
        'Braking efficiency road test'
      ]
    },
    diagnostic: {
      price: '₹699 - ₹999',
      time: '45 Minutes',
      inclusions: [
        'Comprehensive OBD-II scan code diagnosis',
        'Engine ECU sensor telemetry check',
        'Live misfire, throttle & O2 sensor readout',
        'Service indicator light reset',
        'Itemized diagnostic repair report'
      ]
    },
    paint: {
      price: '₹1,999 / panel',
      time: '24 – 48 Hours',
      inclusions: [
        'Dent pulling & metal surface leveling',
        'Anti-corrosion epoxy primer coat',
        'Heated dust-free booth 2K base paint',
        'Clear coat mirror gloss application',
        '3-Year paint peel & fade warranty'
      ]
    }
  },
  sedan: {
    general: {
      price: '₹3,299 - ₹4,499',
      time: '3 – 4 Hours',
      inclusions: [
        'Premium Full Synthetic Engine Oil',
        'OEM Oil Filter & Air Filter swap',
        'Coolant, Brake & Wiper fluid top-ups',
        '45-Point mechanical & electrical check',
        'Underbody wash & tire polish'
      ]
    },
    ac: {
      price: '₹2,299 - ₹2,999',
      time: '2 – 3 Hours',
      inclusions: [
        'Complete AC gas refill & leak pressure test',
        'Condenser & evaporator coil cleaning',
        'Cabin pollen filter replacement',
        'Compressor oil top-up',
        'Disinfection fogging'
      ]
    },
    brakes: {
      price: '₹1,899 - ₹2,799',
      time: '2 Hours',
      inclusions: [
        'Premium front brake pad replacement',
        'Disc rotor inspection & caliper lubrication',
        'Brake line pressure bleeding',
        'ABS sensor check',
        'Road test'
      ]
    },
    diagnostic: {
      price: '₹799 - ₹1,199',
      time: '45 Minutes',
      inclusions: [
        'Full ECU computerized fault scanning',
        'Live sensor reading & electrical check',
        'Transmission & airbag module scan',
        'Reset fault codes',
        'Detailed advisory report'
      ]
    },
    paint: {
      price: '₹2,299 / panel',
      time: '24 – 48 Hours',
      inclusions: [
        'Computerized shade matching',
        'Dent extraction & filler primer',
        'Heated booth finish',
        'High-gloss UV clear coat',
        '3-Year guarantee'
      ]
    }
  },
  csuv: {
    general: {
      price: '₹3,799 - ₹4,999',
      time: '3 – 5 Hours',
      inclusions: [
        'Full Synthetic 5W-30 / 0W-20 Oil',
        'Oil, Air & Fuel Filter check/swap',
        'Suspension linkage & 4x2 check',
        'All fluid levels topped up',
        'Complete foam wash & vacuum'
      ]
    },
    ac: {
      price: '₹2,499 - ₹3,299',
      time: '2 – 3 Hours',
      inclusions: [
        'AC Gas charging & compressor oil',
        'High-pressure condenser wash',
        'Cabin AC filter replacement',
        'Vent airflow & chilling optimization',
        'Interior sanitization'
      ]
    },
    brakes: {
      price: '₹2,199 - ₹3,199',
      time: '2.5 Hours',
      inclusions: [
        'Heavy duty ceramic brake pads',
        'Disc caliper pin servicing & grease',
        'Brake fluid flush',
        'Handbrake cable adjustment',
        'Safety trial'
      ]
    },
    diagnostic: {
      price: '₹899 - ₹1,299',
      time: '45 Minutes',
      inclusions: [
        'OBD-II Multi-system computerized diagnosis',
        'Turbo boost & fuel injection pressure check',
        'Reset check engine lights',
        'Technician breakdown advisory'
      ]
    },
    paint: {
      price: '₹2,499 / panel',
      time: '24 – 48 Hours',
      inclusions: [
        'Precision dent pulling',
        'Rust inhibitor & primer',
        'Oven baked multi-coat finish',
        'Clear coat buffing',
        '3-Year paint warranty'
      ]
    }
  },
  fsuv: {
    general: {
      price: '₹4,999 - ₹6,999',
      time: '4 – 5 Hours',
      inclusions: [
        'Heavy duty 7L+ Synthetic Engine Oil',
        'OEM Oil & Air filter replacement',
        'Differential & 4x4 transfer case inspection',
        'Complete brake & steering check',
        'Heavy chassis steam wash'
      ]
    },
    ac: {
      price: '₹2,999 - ₹3,899',
      time: '3 Hours',
      inclusions: [
        'Dual-zone AC gas evacuation & recharge',
        'Rear blower & duct sanitization',
        'Condenser high pressure flush',
        'Cooling coil leak check',
        'Deodorization'
      ]
    },
    brakes: {
      price: '₹2,799 - ₹3,999',
      time: '3 Hours',
      inclusions: [
        'Heavy SUV high-friction brake pads',
        '4-Wheel disc inspection & greasing',
        'DOT-4 Brake fluid flush',
        'ABS & ESP calibration check'
      ]
    },
    diagnostic: {
      price: '₹999 - ₹1,499',
      time: '1 Hour',
      inclusions: [
        'Advanced 4x4, ECU & TCU diagnostic scan',
        'DPF / Exhaust sensor check',
        'Electrical wiring analysis',
        'Fault code reset report'
      ]
    },
    paint: {
      price: '₹2,799 / panel',
      time: '48 Hours',
      inclusions: [
        'Heavy gauge panel dent extraction',
        'High build primer & heat cure',
        'OEM standard metallic finish',
        'Scratch resistant clear coat',
        '3-Year guarantee'
      ]
    }
  },
  luxury: {
    general: {
      price: '₹7,999 - ₹12,999',
      time: '4 – 6 Hours',
      inclusions: [
        'Manufacturer-spec synthetic oil (Mobil 1 / Castrol Edge)',
        'German OEM Oil Filter & Dual Air Filters',
        '60-Point precision German car check',
        'Computerized service interval reset',
        'Full interior & exterior detail'
      ]
    },
    ac: {
      price: '₹3,999 - ₹5,999',
      time: '3 Hours',
      inclusions: [
        'Multi-zone climate control AC gas refill',
        'HEPA cabin microfilter swap',
        'Sensor calibration',
        'Anti-fungal duct treatment'
      ]
    },
    brakes: {
      price: '₹4,499 - ₹7,999',
      time: '3 Hours',
      inclusions: [
        'OEM Brembo/ATE brake pads with wear sensors',
        'Rotor runout measurement',
        'Synthetic brake fluid pressure flush',
        'EPB electronic reset'
      ]
    },
    diagnostic: {
      price: '₹1,499 - ₹2,499',
      time: '1 Hour',
      inclusions: [
        'OEM diagnostic tool scanner (VCDS/ISTA/Star)',
        'All modules scan (Engine, Transmission, Suspension, BCM)',
        'Sensor telemetry & reset report'
      ]
    },
    paint: {
      price: '₹3,999 / panel',
      time: '48 – 72 Hours',
      inclusions: [
        'Premium Standox / Glasurit German paint system',
        'Laser spectrophotometer color match',
        'Bake booth curing',
        'Mirror ceramic polish',
        '5-Year paint warranty'
      ]
    }
  }
};
