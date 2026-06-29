import { indexer } from "envio";

indexer.onEvent({ contract: "ContinuousFlatRateManagementFeeTrackerFactory", event: "ImplementationSet" }, async ({ event, context }) => {
  context.CFRMgmtFeeTrackerFactory_ImplementationSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    implementation: event.params.implementation,
  });
});

indexer.contractRegister({ contract: "ContinuousFlatRateManagementFeeTrackerFactory", event: "ProxyDeployed" }, async ({ event, context }) => {
  context.chain.ContinuousFlatRateManagementFeeTracker.add(event.params.proxy);
});

indexer.onEvent({ contract: "ContinuousFlatRateManagementFeeTrackerFactory", event: "ProxyDeployed" }, async ({ event, context }) => {
  context.CFRMgmtFeeTrackerFactory_ProxyDeployed.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    proxy: event.params.proxy,
    shares: event.params.shares,
  });
});
