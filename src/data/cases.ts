export const cases = [
  {
    title: "Active Directory Account Lockout",
    problem: "A lab user repeatedly loses access to their domain account.",
    causes:
      "Stale saved credentials, repeated incorrect passwords or a mapped resource using an old password.",
    commands: ["whoami", "hostname"],
    steps:
      "Confirm the account and lockout state, inspect authorized domain logs, check saved credentials and scheduled tasks, then unlock the account with approved permissions.",
    resolution: "Update stale credentials and unlock the account after the source is identified.",
    learned: "Unlocking alone does not solve a recurring lockout; identify the source first.",
  },
  {
    title: "Windows Password Reset",
    problem: "A lab user cannot sign in after forgetting a password.",
    causes: "Forgotten or expired credentials, or a password policy requirement.",
    commands: ["whoami", "net user"],
    steps:
      "Verify identity using the approved process, check account status, reset with authorized tools and require a password change at next sign-in.",
    resolution: "The user signs in with the temporary password and changes it according to policy.",
    learned: "Identity verification and least privilege are essential for password resets.",
  },
  {
    title: "Printer Connectivity Problem",
    problem: "A workstation cannot print to a lab network printer.",
    causes: "Offline printer, changed IP address, incorrect driver or stuck print queue.",
    commands: ["ping <printer-ip>", "ipconfig /all"],
    steps:
      "Check power and connectivity, verify the printer address and port, inspect the queue, and reinstall the correct driver if necessary.",
    resolution:
      "Restore the correct printer port or clear the blocked queue and print a test page.",
    learned: "Separate network reachability from driver and spooler issues.",
  },
  {
    title: "Slow Computer Performance",
    problem: "A lab Windows machine takes too long to respond.",
    causes:
      "High CPU or memory use, low disk space, excessive startup programs or damaged system files.",
    commands: ["systeminfo", "sfc /scannow"],
    steps:
      "Review Task Manager, available storage and startup programs. Check system health and run authorized repair tools after backing up important data.",
    resolution: "Remove unnecessary startup load or repair system files, then compare performance.",
    learned: "Measure the bottleneck before making changes.",
  },
  {
    title: "DNS Resolution Failure",
    problem: "A lab workstation reaches an IP address but not its hostname.",
    causes: "Incorrect DNS server, stale cache or missing DNS records.",
    commands: ["nslookup example.com", "ipconfig /all", "ipconfig /flushdns"],
    steps:
      "Compare IP connectivity with hostname resolution, inspect DNS configuration, query the configured resolver and clear the cache if appropriate.",
    resolution: "Correct the resolver configuration or record and verify name resolution.",
    learned: "An IP connection can work while DNS is broken.",
  },
  {
    title: "DHCP IP Assignment Failure",
    problem: "A lab machine receives an automatic private address instead of a valid lease.",
    causes: "Unavailable DHCP service, exhausted scope, incorrect VLAN or disconnected cable.",
    commands: ["ipconfig /all", "ipconfig /release", "ipconfig /renew"],
    steps:
      "Check the physical link, scope availability and VLAN configuration. Renew the lease after resolving the network or service issue.",
    resolution: "The workstation receives a valid lease, gateway and DNS configuration.",
    learned: "An APIPA address often indicates a DHCP reachability issue.",
  },
  {
    title: "Windows Update Problem",
    problem: "A lab Windows update repeatedly fails.",
    causes: "Insufficient space, interrupted download or damaged update components.",
    commands: ["systeminfo", "sfc /scannow", "DISM /Online /Cleanup-Image /RestoreHealth"],
    steps:
      "Record the error code, check disk space and connectivity, review update history and use supported repair procedures during an approved maintenance window.",
    resolution: "Repair the detected issue and verify the update and restart complete.",
    learned: "Record exact error codes and verify the resulting update state.",
  },
  {
    title: "Remote Desktop Connectivity Failure",
    problem: "An authorized lab connection to a remote Windows host fails.",
    causes: "RDP disabled, firewall rule, unreachable host or insufficient user permission.",
    commands: ["ping <host>", "Test-NetConnection <host> -Port 3389"],
    steps:
      "Verify the destination, approved remote access policy, host availability, RDP configuration and user permissions. Never disable the firewall broadly.",
    resolution: "Correct the authorized RDP setting or scoped rule and verify access.",
    learned: "Reachability, service availability and permissions are separate checks.",
  },
  {
    title: "Network Connectivity Issue",
    problem: "A lab workstation cannot reach network resources.",
    causes: "Disconnected link, incorrect IP settings, gateway failure or route issue.",
    commands: ["ipconfig", "ping <gateway-ip>", "tracert <destination>"],
    steps:
      "Check the cable or Wi-Fi, validate IP configuration, test the local gateway and trace the route to the destination.",
    resolution: "Restore the link or correct the configuration and confirm resource access.",
    learned: "Troubleshoot from the local device outward.",
  },
  {
    title: "Software Installation Failure",
    problem: "An approved application will not install in a lab.",
    causes: "Missing prerequisites, insufficient permission, unsupported OS or damaged installer.",
    commands: ["systeminfo", "whoami"],
    steps:
      "Check compatibility and installer source, review the error log, verify prerequisites and request authorized elevation where needed.",
    resolution:
      "Install the verified application after fixing the identified prerequisite or permission issue.",
    learned: "Use trusted installers and avoid unnecessary elevated access.",
  },
];
