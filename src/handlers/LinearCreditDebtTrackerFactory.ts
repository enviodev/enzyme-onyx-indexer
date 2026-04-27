import { LinearCreditDebtTrackerFactory } from "generated";

LinearCreditDebtTrackerFactory.ImplementationSet.handler(async ({ event, context }) => {
  context.LinearCreditDebtTrackerFactory_ImplementationSet.set({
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

LinearCreditDebtTrackerFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addLinearCreditDebtTracker(event.params.proxy);
});

LinearCreditDebtTrackerFactory.ProxyDeployed.handler(async ({ event, context }) => {
  context.LinearCreditDebtTrackerFactory_ProxyDeployed.set({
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
