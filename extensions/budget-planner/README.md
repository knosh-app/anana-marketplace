# Budget Planner

Set a budget and track how much you have spent. Budget Planner shows the remaining balance and the proportion used. It marks a negative remaining balance as **Over budget**.

## Use

Install **Budget Planner** from Anana's marketplace. Open the **Budget planner** command.

Version `2.0.0` requires AnanaScript 2 and Scene catalogue `^2.0.0` with protocol `1`.

- **Budget** starts at 5,000.
- **Spent so far** starts at 0.
- Edit either Money field, then leave the field to apply the value.
- Select **Reset spent** and confirm to set spending to zero. Your budget stays the same.

Anana saves both values for this extension. The extension uses the host's Money display settings. It does not choose a currency.

The progress bar stays between 0% and 100%. The remaining balance still shows the full amount when spending exceeds the budget. A zero or negative budget shows an empty progress bar.

## Access and surfaces

Budget Planner needs no external account, connection, or credentials. It requests no host-action or UI-effect capabilities. Its reset action changes only its own saved spending value.

You do not need an open document to use Budget Planner. Installation does not ask for document or teamspace scopes.

The manifest supports palette, modal, panel, peek, and block placements. Its root view is an Anana `Panel`.

## Source

- `main.ana`: the `BudgetPlanner` Scene and its reusable `BudgetFields` component. It explicitly imports `Money` from `std.data`, `command` from `core.triggers`, and its UI tags from `core.ui`.
- `manifest.json`: identity, command, compatibility, and capability declarations.

The package uses bundle schema `2`, with `main.ana` as its source entry. The `BudgetPlanner` Scene and its persisted `budget` and `spent` state names are unchanged.

Based on the [Scenes RFC's Budget example](https://github.com/knosh-app/anana/issues/38). Licensed under the repository's [MIT license](../../LICENSE).
