# ASCII ocean

Vendored from https://github.com/stackedlol/ascii-sharks at commit
`c521e24a787e6d4cc460d4cf2b9815f25e4fe453` (stackedlol).

The upstream simulation and canvas renderer power the portfolio background.
Local changes: `OceanEngine.setPaused()` supports the portfolio pause control,
and scheduling respects document visibility. Light mode uses CSS inversion and
grayscale; dark mode shows the original dark renderer with subdued color.
