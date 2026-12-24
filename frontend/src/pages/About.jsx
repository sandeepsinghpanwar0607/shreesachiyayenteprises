import { COMPANY } from '../config.js';

export default function About() {
  return (
    <div className="wrap section">
      <h1 className="page-title">About Us</h1>
      <p><b>{COMPANY.name}</b> supplies industrial sensors, process instruments and automation products. We help customers select the right product for their application.</p>

      <h2 className="sec-title">Our Range</h2>
      <h3>Factory Automation</h3>
      <p>Inductive, Photo Electric, Capacitive, Fiber Optic, Ultrasonic and Distance Sensors, Encoders</p>
      <h3>Safety Products</h3>
      <p>Light Curtains, Laser Scanners, Safety Switches and Relays</p>
      <h3>Process Instruments</h3>
      <p>Level, Pressure and Temperature Instruments, Pressure Gauges, Flow Meters</p>
      <h3>Automation Products</h3>
      <p>VFDs, PLCs, HMIs, IoT and Cloud Solutions</p>

      <h2 className="sec-title">Contact</h2>
      <p>{COMPANY.address}</p>
      <p>{COMPANY.phone} | {COMPANY.email}</p>
    </div>
  );
}