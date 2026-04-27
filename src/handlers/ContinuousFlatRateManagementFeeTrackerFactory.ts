import { ContinuousFlatRateManagementFeeTrackerFactory } from "generated";

ContinuousFlatRateManagementFeeTrackerFactory.ImplementationSet.handler(async ({ event, context }) => {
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

ContinuousFlatRateManagementFeeTrackerFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addContinuousFlatRateManagementFeeTracker(event.params.proxy);
});

ContinuousFlatRateManagementFeeTrackerFactory.ProxyDeployed.handler(async ({ event, context }) => {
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
