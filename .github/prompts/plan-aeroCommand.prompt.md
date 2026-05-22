## Plan: AeroCommand Frontend UI/UX Structure

This approach removes the standard manual Tab Navigation and replaces it with a state-driven automatic interface that switches depending on the connected drone. 

**Steps**
1. **Initialize Global State**: Set up a store (e.g., Zustand) to handle the connection state (`Searching`, `AgroScan`, `RescueEye`, `FireHawk`).
2. **Restructure Directory (`app/`)**: Remove the default `(tabs)` design and implement a conditional rendering model via `app/index.tsx` or a custom slot in `_layout.tsx`.
3. **Build Core Shared Panel Components**: Create `BaseMap.tsx`, `TelemetryBar.tsx`, and `SafetyPanel.tsx`. These are shared across all drones.
4. **Develop Module UI**: Implement the AgroScan, RescueEye, and FireHawk screens utilizing their unique themes and specific sensor panel requirements.
5. **Develop Logs Screen**: Create the `sessions.tsx` screen for historical access. 

---

### Navigation Flow (Which page after which page)
1. **`app/index.tsx` (Waiting Screen)** 
   - *Appears first automatically*. State: "Searching for drone..."
   - *Next*: Automatically transitions to the matching Drone Module (Agro, Rescue, or Fire) as soon as the MAVLink packet identifies the drone.
   - *Alternative*: Transitions to `app/manual-select.tsx` (Manual Override) if an unrecognized drone is identified.
2. **`app/drone/[type].tsx` (Active Module Pages)**
   - Depends on the auto-detected drone ID. Loads the shared Map/Safety components + the Drone-Specific Mission Layer panels.
3. **`app/sessions.tsx` (Session History)**
   - Accessed via a menu icon on any screen, displaying logs and archives of previous flights.

---

### Content of the Pages

**1. Connecting Screen (`index.tsx`)**
- Animated searching drone icon.
- "Searching for drone..." text.
- Manual Override selection button.

**2. Active Drone Module** 
- **Core Layer (Shared across all)**:
    - **BaseMap**: Satellite/Terrain map (via *Mapbox GL*) showing the drone marker, flight path, and geofence.
    - **Telemetry Panel (Bottom)**: Battery %, altitude (m), speed (m/s), GPS fix quality, flight mode label, signal strength.
    - **Safety Controls (Top-Right)**: RETURN HOME (blue), HOLD POSITION (grey), EMERGENCY STOP (red).
- **Mission Layer (Overlays)**:
    - **AgroScan**: NDVI heatmap overlay (colors ranging from red to green), soil moisture zones panel, and spray/seed grid planner.
    - **RescueEye**: Thermal mapping panel / survivor targeting coordinates.
    - **FireHawk**: Fire-front map marker, high-contrast UI.

---

### Color Combinations
The app will dynamically mount themes based on the detected drone module.

- **AgroScan Theme**: Green primary (`#27AE60`) — natural, field-focused.
- **RescueEye Theme**: Blue primary (`#2980B9`) — calm, operational clarity.
- **FireHawk Theme**: Red primary (`#C0392B`) — urgent, high-contrast.
- **Dynamic Telemetry Alerts** (Battery examples):
    - **> 40%**: Green status.
    - **20% - 40%**: Amber / Yellow.
    - **< 20%**: Red background with a pulsing animation to indicate a critical state.

---

### Typography and Font Sizes
Because operators will use this app outdoors (potentially on tablets or in harsh conditions), fonts must prioritize high legibility, hit-area scale, and avoid layout shifts natively.

- **Critical Telemetry Data** (altitude, speed, battery %): **`32px` Bold** with `tabular-nums` so numbers don't jump horizontally as they change.
- **Primary Safety Buttons**: **`20px - 24px` Bold** with larger padding. 
- **Titles & Core Labels**: **`18px` Semi-Bold**.
- **Secondary Text / Units**: **`14px` Regular**.

---

**Relevant files to modify:**
- `fontend/app/_layout.tsx` — We will remove the tabs and configure global routing.
- `fontend/app/index.tsx` — Transform into the dynamic detector screen.
- Create `fontend/components/core/TelemetryBar.tsx` and `SafetyPanel.tsx`.