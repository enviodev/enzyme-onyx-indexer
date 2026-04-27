import { ContinuousFlatRatePerformanceFeeTrackerFactory } from "generated";

ContinuousFlatRatePerformanceFeeTrackerFactory.ImplementationSet.handler(async ({ event, context }) => {
  context.CFRPerfFeeTrackerFactory_ImplementationSet.set({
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

ContinuousFlatRatePerformanceFeeTrackerFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addContinuousFlatRatePerformanceFeeTracker(event.params.proxy);
});

ContinuousFlatRatePerformanceFeeTrackerFactory.ProxyDeployed.handler(async ({ event, context }) => {
  context.CFRPerfFeeTrackerFactory_ProxyDeployed.set({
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
