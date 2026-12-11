import Template from "./Template";

// The plain-language privacy answer. Short because the practice is short:
// we collect almost nothing, we show only aggregates, we never sell or share.
// Every claim here is checkable against the open-source worker code.
export default function Privacy() {
  return (
    <Template idx="→ privacy" title="What we do with your info.">
      <p>
        <b>When you sign, we store:</b> your email, your state (or your country if you sign from
        outside the US), your zip if you chose to give one, the time you signed, and a random token
        we generate. That row is your signature. It's how we prove to lawmakers that real
        constituents care. No name, no address, no phone number.
      </p>
      <p>
        <b>When you log a call,</b> we store your state, the kind of action (call, voicemail, or
        email), and the time. Nothing that identifies you.
      </p>
      <p>
        <b>What RTI never stores:</b> your IP address, your location, cookies, analytics, or
        trackers of any kind. There is no Google Analytics, no pixel, no fingerprinting script on
        this site. If you use the location button on a call page, your coordinates are used once to
        find your public state lawmakers and are never saved. When you look up your reps by zip, the
        zip is used for that one lookup and is not saved on our side.
      </p>
      <p>
        <b>Bot checks when you sign and when you log a call:</b> we run Cloudflare Turnstile
        invisibly so bots can't fake signatures or calls. That's what keeps the count real. To
        check a request, our server passes your IP address to Cloudflare along with the Turnstile
        token, so Cloudflare receives it. Turnstile is operated by Cloudflare under its{" "}
        <a
          href="https://www.cloudflare.com/turnstile-privacy-policy/"
          rel="noreferrer"
          target="_blank"
        >
          Turnstile privacy addendum
        </a>
        . We keep only the pass or fail result, never the IP.
      </p>
      <p>
        <b>What stays on your device:</b> your browser's local storage keeps your zip (if you gave
        one) and a note that you already signed. That lets the call pages find your offices without
        asking again, and stops us asking you to sign twice. It stays in your browser. Clear your
        site data to remove it.
      </p>
      <p>
        <b>What the public sees:</b> counts only. The live counter and the stats page show
        aggregate numbers per state. There is no endpoint that returns emails — the API serves
        totals, period. Your email is never shown to anyone, including the lawmakers we bring
        counts to.
      </p>
      <p>
        <b>What we'll use your email for:</b> a heads-up when your state has a bill that needs
        action, and nothing else. No spam, no newsletters you didn't ask for, no selling, no
        renting, no sharing with any third party, ever. Every email we send will include a way
        out.
      </p>
      <p>
        <b>Where it lives:</b> an encrypted database that only the people who run RTI can access.
      </p>
      <p>
        <b>Want out?</b> Email{" "}
        <a href="mailto:volunteer@righttointelligence.org?subject=Remove%20my%20signature">
          volunteer@righttointelligence.org
        </a>{" "}
        from the address you signed with and we'll delete your signature.
      </p>
      <p>
        <b>Check our work:</b> this site is open source at{" "}
        <a href="https://github.com/righttointelligence/rti-site" rel="noreferrer" target="_blank">
          github.com/righttointelligence/rti-site
        </a>
        . The code that handles your signature is public — you don't have to take our word for any
        of this.
      </p>
    </Template>
  );
}
