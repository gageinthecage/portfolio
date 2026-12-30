import { End, Facts, Note, Part } from "@/components/page";
import RadarDial from "@/components/figures/RadarDial";
import { Phantom, Twice } from "@/components/figures/still";

function Fault({ title, text, children }: { title: string; text: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="fault">
      <div className="t"><h2>{title}</h2><p>{text}</p></div>
      {children}
    </section>
  );
}

export default function Radar() {
  return (
    <main className="deep flat">
      <header className="rhero">
        <h1>Ultrasonic radar</h1>
        <p>A sensor on a small motor sweeps 150 degrees, times each echo, and draws what it hears.</p>
        <RadarDial />
      </header>
      <Facts items={[
        ["Kind", "Hardware"],
        ["Built with", "Arduino Uno, SG90 servo, HC-SR04 sensor, C++"],
        ["Result", "Program 15% smaller, no more phantom readings"],
      ]} />

      <section className="build">
        <video src="/projects/radar-demo.mp4" poster="/projects/radar-demo-poster.jpg" width={1080} height={1152} muted loop playsInline controls preload="none" />
        <div>
          <h2>The build</h2>
          <p>
            The sensor sends a burst of sound too high to hear and waits for it to come back. Sound covers a centimeter and returns
            in about 58 microseconds, so the wait gives the distance. The motor moves one degree, and it happens again.
          </p>
          <p>
            It started from the How To Mechatronics radar tutorial, and that original version is the one running in this video. Then
            the firmware was taken apart and rewritten. These are the three things that were wrong with it.
          </p>
        </div>
      </section>

      <Fault title="It saw things that weren’t there" text="With nothing in range, the sensor still holds its signal for about 38 milliseconds. The original read that as an object 646 cm away. The rewrite stops listening after 30 and reports zero. Thirty is still enough for the sensor’s full 4 meters, which takes 23. It also means a loose wire can’t freeze the sweep for a second at every step.">
        <Phantom />
      </Fault>
      <Fault title="It did decimals the hard way" text="The chip has no hardware for decimals, so multiplying by 0.034 pulls in a whole software library. Dividing the echo time by 58 gives the same centimeters with whole numbers. Compiled for the same board, the program went from 4,422 bytes to 3,762.">
        <div className="flash" role="img" aria-label="Program size: original 4,422 bytes, rewrite 3,762 bytes">
          <span>the original: 4,422 bytes</span>
          <span style={{ width: `${(3762 / 4422) * 100}%` }}>the rewrite: 3,762 bytes</span>
        </div>
      </Fault>
      <Fault title="It counted one angle twice" text="Two loops, one out and one back, both measured at 165 degrees. One loop that turns around at each end measures every angle once a pass.">
        <Twice />
      </Fault>

      <Part title="Why it waits 30 milliseconds">
        <p>
          Before each ping the code pauses so the motor can settle. The servo only listens for a new position every 20 milliseconds,
          and moving one degree takes about 2 more. Thirty covers both with a little to spare. Much less and the sensor would
          sometimes measure while it’s still moving.
        </p>
      </Part>
      <Part title="What’s next">
        <p>
          The program still does one thing at a time. While it waits for an echo it can’t do anything else, which is fine for one
          sensor and wrong for two. The next version would time the echo with an interrupt and keep the motor moving meanwhile.
        </p>
        <Note id="radar-next" />
      </Part>
      <End slug="radar" />
    </main>
  );
}
