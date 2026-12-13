# Budget Planner

Set a budget and track how much you have spent. Budget Planner shows the remaining balance and the proportion used. It marks a negative remaining balance as **Over budget**.

## Use

Install **Budget Planner** from Anana's marketplace. Open the **Budget planner** command.

- **Budget** starts at 5,000.
- **Spent so far** starts at 0.
- Edit either Money field, then leave the field to apply the value.
- Select **Reset spent** and confirm to set spending to zero. Your budget stays the same.

Anana saves both values for this extension. The extension uses the host's Money display settings. It does not choose a currency.

The progress bar stays between 0% and 100%. The remaining balance still shows the full amount when spending exceeds the budget. A zero or negative budget shows an empty progress bar.

## Access and surfaces

Budget Planner needs no external account, connection, or credentials. It requests no host-action or UI-effect capabilities. Its reset action changes only its own saved spending value.

The manifest supports palette, modal, panel, peek, and block placements. Its root view is an Anana `Panel`.

## Source

- `main.ana`: the `BudgetPlanner` Scene and its reusable `BudgetFields` component.
- `manifest.json`: identity, command, compatibility, and capability declarations.

Based on the [Scenes RFC's Budget example](https://github.com/knosh-app/anana/issues/38). Licensed under the repository's [MIT license](../../LICENSE).
