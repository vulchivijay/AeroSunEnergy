# 20 V Solar + 20 V VAWT Highway Warning Light

**Document ID:** ASE-HWL-PRB-001  
**Revision:** A  
**Status:** Concept / Preliminary  
**Prepared by:** Product Architecture Agent  
**Date:** 25 December 2026

> This is a preliminary engineering blueprint, not a released manufacturing package. Source ratings, dimensions, wind-loading data, battery capacity, controller settings, and electrical protection values must be verified before procurement or construction.

## Phase 1 — Product Discovery and Requirements

### Reference configuration

| Parameter              |                                  Reference assumption |
| ---------------------- | ----------------------------------------------------: |
| Solar source           |                            20 V nominal, 80 W maximum |
| VAWT source            |                 20 V nominal, 100 W nameplate maximum |
| LED load               |                      30 W peak, pulsed duty cycle TBD |
| System voltage         |                                       24 V nominal DC |
| Battery                |                                   24 V, 40 Ah LiFePO4 |
| Battery nominal energy |                                                960 Wh |
| Warning operation      |                24 hours with energy-saving scheduling |
| Product type           | Pole-mounted hybrid solar/wind highway warning beacon |

The term “20 V” may refer to open-circuit voltage, rated operating voltage, or battery charging voltage. The solar module and VAWT generator datasheets must confirm whether these values are compatible with the intended 24 V battery bus.

### Intended function

- Charge the battery from the solar and wind sources independently.
- Operate the warning beacon continuously or according to the approved highway traffic-management schedule.
- Provide visible flashing, synchronised multiple-beacon control, and fault indication where required.
- Protect the battery and electrical system from overvoltage, overcurrent, reverse polarity, short circuit, overtemperature, and unsafe discharge.
- Prevent turbine overspeed and back-feeding.
- Provide grounding, surge protection, isolation, and lockable service access.

### Preliminary acceptance criteria

| Requirement              | Preliminary criterion                                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Charging                 | Solar and wind controllers enter charging independently                                                                    |
| Schedule control         | The warning beacon follows the approved flash pattern and operating schedule                                               |
| Warning runtime          | 24 hours at the selected duty cycle, subject to weather and autonomy requirements                                          |
| Overspeed control        | The turbine is disconnected or mechanically/electronically limited at overspeed                                            |
| Battery protection       | The controller disconnects loads before unsafe voltage                                                                     |
| Electrical isolation     | Accessible battery and DC isolators are visibly labelled                                                                   |
| Environmental protection | Outdoor equipment meets an approved ingress and corrosion specification                                                    |
| Structural safety        | Pole, crash-zone furniture, foundation, blades, bearings, and fasteners withstand applicable wind and vehicle-impact loads |
| Visibility               | Beacon output, flash pattern, colour, and placement meet the approved highway authority requirement                        |

## Phase 2 — Product Architecture

```mermaid
flowchart LR
    SP[Solar PV module] --> SC[Solar MPPT controller]
    WT[VAWT generator] --> RC[Rectifier and wind controller]
    SC --> BB[Protected 24 V battery bus]
    RC --> BB
    BB --> BP[BMS and DC protection]
    BP --> LL[LED beacon driver and warning light]
    LS[Light sensor / timer] --> LL
```

### Main assemblies

1. Solar panel and bracket assembly
2. VAWT rotor and generator assembly
3. Pole, flange, foundation, and support brackets
4. Hybrid charge and DC protection enclosure
5. LiFePO4 battery enclosure
6. LED warning beacon and controller
7. Wiring, grounding, surge protection, and identification

The solar and wind sources must not be directly paralleled. Each source requires compatible regulation and battery-current control.

## Phase 3 — Conceptual and Industrial Design

- Mount the solar panel within the roadside assembly and away from turbine shadow.
- Install the VAWT outside the highway clear zone or behind an approved vehicle-impact barrier unless a qualified impact assessment permits otherwise.
- Use breakaway or frangible mounting details where required for roadside safety.
- Use a lockable, ventilated battery enclosure or separate pole compartment.
- Provide an isolation switch, fuses, surge protection, terminal access, and battery service clearance.
- Position the warning beacon below the rotor to reduce blade and maintenance conflict.
- Separate low-voltage DC cables from pedestrian-accessible panels and sharp edges.

Rotor blade clearance, fall protection, turbine failure, and pole-reach requirements need specialist review. No numerical pole, foundation, or rotor dimensions are defined because verified wind loads and site conditions are unavailable.

## Phase 4 — Engineering and Technical Design

### Electrical system

- Use one solar MPPT controller sized from confirmed solar voltage, current, and temperature ratings.
- Rectify the VAWT three-phase or DC output and use a wind-charge controller designed for the generator characteristics.
- Use a matched 24 V LiFePO4 battery and BMS.
- Use an LED beacon driver rated for the battery operating voltage range.
- Use a controller, timer, or approved traffic schedule for beacon activation and duty-cycle control.
- Consider an approved dump-load or braking arrangement if the wind controller cannot limit overspeed.

### Preliminary energy calculation

For a planning example with a 30 W peak beacon operating at a 25% flash duty cycle for 24 hours:

\[
30\text{ W}\times0.25\times24\text{ h}=180\text{ Wh/day}
\]

Allowing 20% for system losses:

\[
180\div0.80=225\text{ Wh/day approximately}
\]

Usable battery energy at an assumed 80% depth-of-discharge limit:

\[
24\text{ V}\times40\text{ Ah}\times0.80=768\text{ Wh}
\]

Reference autonomy:

\[
768\div225=3.41\text{ days}
\]

This is a planning estimate, not a release calculation. Final autonomy depends on battery temperature, cycle-life limits, local solar and wind resources, LED dimming, discharge limits, and controller efficiency.

### Required engineering validation

- VAWT power curve and cut-in, rated, and cut-out wind speeds
- Open-circuit voltage and full-load current for both sources
- Battery chemistry, heating limits, BMS limits, and cycle-life data
- Solar MPPT voltage/current compatibility
- Wind controller voltage/current compatibility
- Pole, flange, bracket, and foundation calculations
- Rotor fatigue, blade attachment, shaft, bearing, and containment analysis
- Lightning, surge, and grounding assessment
- LED photometric distribution and glare assessment

## Phase 5 — Material Selection

| Component         | Reference material                                                   | Reason                                     | Alternative                       |
| ----------------- | -------------------------------------------------------------------- | ------------------------------------------ | --------------------------------- |
| Pole              | Galvanized structural steel to an applicable standard                | Strength and outdoor durability            | Supplier-approved aluminium pole  |
| Solar frame       | Manufacturer aluminium frame                                         | Low weight and corrosion resistance        | Supplier-approved equivalent      |
| VAWT blades       | UV-stable composite or aluminium, supplier confirmed                 | Low weight and fatigue resistance          | Qualified moulded polymer         |
| Hub and shaft     | Heat-treated alloy steel                                             | Strength and machinability                 | Supplier-certified equivalent     |
| Bearings          | Sealed corrosion-resistant bearings                                  | Reduced contamination                      | Marine-rated sealed bearings      |
| Battery enclosure | Powder-coated aluminium or flame-retardant polymer                   | Mechanical and thermal protection          | Certified outdoor battery cabinet |
| Fasteners         | Hot-dip galvanized or 316 stainless steel, compatibility reviewed    | Outdoor corrosion resistance               | Qualified coated alloy fasteners  |
| Cable             | UV- and water-resistant DC cable                                     | Outdoor electrical service                 | Manufacturer-approved equivalent  |
| Beacon housing    | Die-cast aluminium or UV-stable polymer with ingress-protected cover | Heat dissipation and environmental sealing | Approved traffic beacon           |

Final grades require supplier datasheets and qualified structural, electrical, and corrosion review.

## Phase 6 — Bill of Materials

| Item | Provisional part number | Component                                | Quantity | Status               | Manufacturing or purchase method              |
| ---: | ----------------------- | ---------------------------------------- | -------: | -------------------- | --------------------------------------------- |
|    1 | ASE-HWL-PV-001          | 20 V nominal solar panel                 |        1 | Purchased            | Certified PV module                           |
|    2 | ASE-HWL-SC-001          | Solar MPPT controller                    |        1 | Purchased            | Rated for confirmed panel and battery voltage |
|    3 | ASE-HWL-WT-001          | VAWT rotor assembly                      |        1 | Purchased/fabricated | Supplier drawing and balancing required       |
|    4 | ASE-HWL-GN-001          | Wind generator                           |        1 | Purchased            | Rated for controlled 24 V charging            |
|    5 | ASE-HWL-WC-001          | Rectifier and wind-charge controller     |        1 | Purchased            | Confirmed generator compatibility             |
|    6 | ASE-HWL-BT-001          | 24 V LiFePO4 battery, 40 Ah reference    |        1 | Purchased            | Integrated BMS required                       |
|    7 | ASE-HWL-BMS-001         | BMS and battery isolator                 |    1 set | Purchased            | Matched to battery and operating temperature  |
|    8 | ASE-HWL-LD-001          | 30 W peak LED warning beacon and driver  |        1 | Purchased            | 24 V-compatible, flash-control-ready          |
|    9 | ASE-HWL-LS-001          | Highway schedule/light sensor/controller |        1 | Purchased            | Outdoor ingress rating confirmed              |
|   10 | ASE-HWL-DC-001          | Outdoor charge and protection enclosure  |        1 | Purchased/fabricated | Ingress and fire rating confirmed             |
|   11 | ASE-HWL-PD-001          | Fuses, isolators, SPD, terminals         |    1 set | Purchased            | Rated for system voltage and fault current    |
|   12 | ASE-HWL-PO-001          | Pole, flange, and foundation hardware    |    1 set | Fabricated/purchased | Structural design required                    |
|   13 | ASE-HWL-MT-001          | Solar and turbine mounting brackets      |    1 set | Fabricated           | Interfaces verified                           |
|   14 | ASE-HWL-CB-001          | DC cable and glands                      |    1 set | Purchased            | Current, voltage, UV, and temperature rated   |
|   15 | ASE-HWL-ER-001          | Grounding and lightning components       |    1 set | Purchased            | Site soil and lightning risk reviewed         |
|   16 | ASE-HWL-LB-001          | Labels, fasteners, and packaging         |    1 set | Mixed                | Weather-resistant marking                     |

Costs, supplier quotations, scrap allowances, tooling, and batch quantities require confirmation. No supplier price or availability is asserted.

## Phase 7 — Manufacturing Process Planning

| Assembly             | Process                                                                       | Critical controls                                           |
| -------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Pole                 | Cutting, drilling, welding, forming, surface preparation, galvanizing/coating | Dimensions, weld procedure, coating thickness, straightness |
| Mounting brackets    | Cutting, bending, drilling, surface treatment                                 | Interface dimensions, load-bearing holes                    |
| Rotor blades         | Supplier moulding or fabrication                                              | Airfoil/profile, thickness, crack control, UV resistance    |
| Hub and shaft        | Machining, drilling, keyway formation                                         | Runout, shaft alignment, bearing fit                        |
| Generator            | Supplier winding and final assembly                                           | Phase output, insulation, bearing condition                 |
| Protection enclosure | Cutouts, gasket fitting, terminal installation                                | Creepage, ingress seal, strain relief                       |
| Battery system       | Qualified battery assembly or purchased module integration                    | BMS compatibility, cell matching, thermal control           |
| Final assembly       | Positioning, fastening, wiring, alignment                                     | Polarity, torque, grounding, cable routing                  |

Preliminary process parameters must be replaced by approved work instructions and supplier process capability data.

## Phase 8 — Machinery, Tools, and Infrastructure

**Essential**

- Metal cutting, drilling, bending, and welding equipment
- Qualified welding procedures and inspection
- Controlled coating or galvanizing supply
- Torque-controlled tools
- Insulation-resistance tester
- Multimeter and calibrated DC load bank
- Approved battery test equipment
- Generator and rotor test setup
- Ground-bond tester
- Blade balancing equipment
- Crane or approved lifting equipment for assembly

**Infrastructure**

- ESD controls for electronic assembly
- Battery charging and fire-safety area
- Lockout/tagout controls
- Traceability and incoming-inspection area
- Outdoor rotor test enclosure or accredited test facility
- Lightning, structural, and compliance test access

Capacity, staffing, floor area, bottlenecks, and takt time cannot be estimated until batch volume and validated cycle times are available.

## Phase 9 — Step-by-Step Production Workflow

```mermaid
flowchart TD
    I[Incoming inspection] --> P1[Pole fabrication]
    I --> P2[Bracket fabrication]
    I --> P3[Purchased PV, turbine, battery and electronics inspection]
    P1 --> C1[Coat and cure]
    P2 --> C1
    P3 --> E1[Electrical subassembly]
    C1 --> F1[Final pole assembly]
    E1 --> F1
    F1 --> QC1[Mechanical and electrical inspection]
    QC1 --> T1[Prototype / production testing]
    T1 --> QC2[Final release inspection]
    QC2 --> P[Pack and dispatch]
```

Quality gates are required after incoming inspection, coating, electrical subassembly, and final testing.

## Phase 10 — Assembly Procedure

1. Inspect the pole, flange, brackets, rotor, battery, controller, warning beacon, cables, and fasteners against the approved BOM.
2. Verify that all DC sources and batteries are isolated before wiring.
3. Install the pole, foundation, flange, and bracket according to released structural drawings.
4. Install and secure the battery enclosure and battery pack.
5. Install the solar MPPT controller, DC isolator, fuse, and surge protection.
6. Install the rectifier and wind controller according to the generator supplier instructions.
7. Connect the two source controllers only to the protected battery bus.
8. Install the BMS and verify its voltage and temperature sensing.
9. Install the LED warning beacon and connect it to the approved controller or driver.
10. Terminate cables with strain relief and weather-rated glands.
11. Ground the pole, enclosure, turbine, solar frame, and battery cabinet.
12. Configure voltage limits, charging parameters, light-sensor threshold, and dimming schedule.
13. Perform a no-load wiring, insulation, polarity, and continuity inspection.
14. Apply the test load and demonstrate charging, load switching, and battery protection.
15. Fit warnings, identification labels, covers, and inspection records.

Torque values, cable sizes, fuse ratings, pole embedment depth, foundation dimensions, and controller settings require released engineering drawings.

## Phase 11 — Quality Control and Inspection

| Check                 | Acceptance criteria                                     | Method                               | Frequency | Record                     |
| --------------------- | ------------------------------------------------------- | ------------------------------------ | --------- | -------------------------- |
| Incoming PV module    | Correct model, no damage, confirmed electrical rating   | Datasheet and visual inspection      | 100%      | Incoming inspection record |
| Incoming battery      | Correct chemistry, voltage, BMS, no damage              | Datasheet and functional check       | 100%      | Battery inspection record  |
| Rotor and blades      | No cracks, correct balance, matching parts              | Visual and supplier balance evidence | 100%      | Rotor inspection record    |
| Welded structure      | No uncontrolled cracks or unacceptable deformation      | Approved visual/weld procedure       | 100%      | Weld inspection record     |
| Coating               | Continuous coating within approved thickness range      | Approved coating test                | 100%      | Coating record             |
| Wiring                | Correct polarity, labelling, strain relief, termination | Visual and continuity test           | 100%      | Electrical checklist       |
| Grounding             | Continuity and resistance within approved design limit  | Ground-bond tester                   | 100%      | Grounding test record      |
| Controller protection | Charging and load disconnect operate at approved limits | Controlled functional test           | 100%      | Functional test record     |
| Final rotation        | No rubbing, abnormal noise, or unsafe movement          | Slow-turn inspection                 | 100%      | Assembly checklist         |
| Battery isolation     | Accessible and clearly labelled                         | Visual and functional check          | 100%      | Final inspection record    |

Failure response must include defect quarantine, cause analysis, approved repair or replacement, and reinspection.

## Phase 12 — Testing and Validation

| Test                     | Objective                                                          | Acceptance basis                                  | Status  |
| ------------------------ | ------------------------------------------------------------------ | ------------------------------------------------- | ------- |
| Solar charging           | Verify MPPT output and battery charging                            | Within controller and battery limits              | Planned |
| Wind charging            | Verify rectification and safe battery connection                   | Stable charging without reverse current           | Planned |
| Combined charging        | Verify simultaneous sources                                        | No cross-source instability or overvoltage        | Planned |
| Warning runtime          | Verify 24-hour operation at the approved duty cycle                | Final battery and flash schedule                  | Planned |
| Schedule switching       | Verify automatic warning schedule operation                        | Approved schedule, timing, and repeatability      | Planned |
| Battery protection       | Verify low/high voltage and overcurrent response                   | BMS and controller datasheets                     | Planned |
| Insulation and grounding | Verify electrical safety                                           | Applicable IEC or national requirement            | Planned |
| Surge protection         | Verify SPD operation and coordination                              | Risk-assessed design                              | Planned |
| IP protection            | Verify enclosure sealing                                           | Applicable enclosure standard                     | Planned |
| Structural wind test     | Verify pole and rotor system                                       | Approved analysis and test evidence               | Planned |
| Rotor fatigue            | Verify blades, hub, shaft, bearings, and fasteners                 | Prototype durability programme                    | Planned |
| Blade containment        | Verify unsafe failure risk is mitigated                            | Hazard analysis and specialist review             | Planned |
| Photometry               | Verify beacon intensity, colour, flash pattern, and viewing angles | Traffic-signal photometry and applicable standard | Planned |
| Traffic-site clear-zone  | Verify roadside placement and crash-safety requirements            | Highway authority and qualified safety review     | Planned |

No test has been performed in preparing this blueprint. Test reports, test equipment calibration, and witnessed acceptance are required.

## Phase 13 — Safety, Standards, and Compliance

Potentially applicable standards include:

- IEC 62109 — power-converter safety
- IEC 60598 — luminaires, if applicable to the selected beacon housing
- IEC 60529 — ingress protection
- IEC 61215 — PV module qualification
- IEC 61400-2 — small wind turbine design, where applicable
- IEC 62305 — lightning protection
- IEC 60364 — low-voltage electrical installation
- Applicable national standards for structural steel, wind loading, concrete, road traffic signs and safety devices, work-zone warning equipment, clear zones, and electrical installation

Applicability must be confirmed for the target country and local authority.

| Hazard                          | Control                                                                                  | Residual risk                           |
| ------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------- |
| Blade separation or overspeed   | Certified rotor, overspeed control, exclusion zone, structural analysis                  | Requires specialist validation          |
| Electrical shock                | Isolation, fuses, SPD, labelling, qualified installation                                 | Requires commissioning verification     |
| Battery fire or thermal runaway | Certified LiFePO4 pack, BMS, ventilation, thermal isolation                              | Requires battery-specific test evidence |
| Pole structural failure         | Structural analysis, foundation design, corrosion protection                             | Requires signed structural design       |
| Lightning surge                 | Coordinated grounding and surge protection                                               | Requires site risk assessment           |
| Maintenance fall hazard         | Lockout, safe access, exclusion zone                                                     | Requires installation procedure         |
| Glare or misleading signal      | Approved colour, flash pattern, intensity, optical control, and placement                | Requires highway authority approval     |
| Vehicle impact                  | Approved roadside location, breakaway/frangible hardware, barrier, and clear-zone design | Requires traffic-safety engineering     |
| Cable damage or movement        | Strain relief, glands, UV-rated routing                                                  | Requires installation inspection        |

## Phase 14 — Packaging and Final Documentation

### Packaging

- Crate pole sections and mounting brackets.
- Protect rotor blades against impact and contamination.
- Transport the battery in compliant packaging.
- Protect PV-module faces and corners.
- Seal and label the electronics enclosure.
- Include a document pouch with commissioning and inspection records.
- Use durable serial-number, handling, warning, and batch labels.

### Documents

- Installation and commissioning manual
- Foundation and pole installation drawing
- Electrical single-line diagram
- Controller and BMS parameter sheet
- VAWT brake and overspeed procedure
- Battery operation and replacement instructions
- Maintenance and fault-finding guide
- Spare-parts list
- Inspection and test records
- Warranty and decommissioning guidance

## Phase 15 — Production Readiness

| Area                           | Status               | Open action                                                        |
| ------------------------------ | -------------------- | ------------------------------------------------------------------ |
| Concept                        | Preliminary complete | Confirm configuration                                              |
| PRS                            | Draft complete       | Approve operating environment and runtime                          |
| Source ratings                 | Blocked              | Obtain verified PV and VAWT datasheets                             |
| Controller architecture        | Pending              | Match controllers to the battery and sources                       |
| Pole and foundation            | Blocked              | Complete structural engineering                                    |
| VAWT                           | Blocked              | Select, certify, balance, and overspeed-protect                    |
| Optical and photometric design | Blocked              | Complete beacon intensity, colour, flash, and viewing-angle layout |
| BOM pricing                    | Pending              | Obtain supplier specifications and quotations                      |
| Prototype                      | Not produced         | Build controlled prototype                                         |
| Testing                        | Not performed        | Execute and report validation programme                            |
| Production approval            | Blocked              | Close PRR actions                                                  |

## Phase 16 — Final Handover

| Deliverable             | Completion status | Approval owner                    | Pending action                             |
| ----------------------- | ----------------- | --------------------------------- | ------------------------------------------ |
| PRS                     | Draft             | Product owner                     | Confirm runtime, environment, and volume   |
| Architecture            | Preliminary       | Electrical lead                   | Confirm controller topology                |
| Engineering drawings    | Not started       | Mechanical/electrical engineering | Generate released drawings                 |
| Mechanical analysis     | Not started       | Structural engineer               | Calculate pole, foundation, and wind loads |
| Rotor design            | Not started       | Wind-turbine engineer             | Select, certify, and balance rotor         |
| BOM                     | Preliminary       | Manufacturing                     | Obtain specifications and quotes           |
| Assembly instruction    | Draft             | Manufacturing engineering         | Validate on prototype                      |
| Quality plan            | Draft             | Quality lead                      | Approve sampling and instruments           |
| Validation plan         | Draft             | Test engineer                     | Execute and document tests                 |
| Compliance matrix       | Draft             | Compliance lead                   | Confirm applicable standards               |
| Packaging specification | Preliminary       | Logistics                         | Approve transport and battery packaging    |
| Production readiness    | Not complete      | PRR committee                     | Close blocked items                        |

No CAD model, manufacturing drawing, supplier-certified BOM, prototype test report, or regulatory approval has been produced or claimed.
