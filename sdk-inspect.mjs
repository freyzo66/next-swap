
import * as sdk from "@ammora-protocol/sdk";

console.log("NEXT - AMMORA SDK CHECK");
console.log("SDK version: 0.4.4");

const exports = Object.keys(sdk).sort();

console.log("\nDeployment exports:");
console.log(
  exports.filter(x =>
    /giwa|deployment|manifest/i.test(x)
  )
);

console.log("\nLaunchpad exports:");
console.log(
  exports.filter(x =>
    /launch|curve|config|graduat|quote|buy|sell|fee/i.test(x)
  )
);

if (exports.length === 0) {
  throw new Error("SDK exports not found");
}

console.log("\nSDK IMPORT SUCCESS");
