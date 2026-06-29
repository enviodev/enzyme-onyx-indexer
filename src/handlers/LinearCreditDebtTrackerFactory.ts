import { indexer } from "envio";

indexer.onEvent({ contract: "LinearCreditDebtTrackerFactory", event: "ImplementationSet" }, async ({ event, context }) => {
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

indexer.contractRegister({ contract: "LinearCreditDebtTrackerFactory", event: "ProxyDeployed" }, async ({ event, context }) => {
  context.chain.LinearCreditDebtTracker.add(event.params.proxy);
});

indexer.onEvent({ contract: "LinearCreditDebtTrackerFactory", event: "ProxyDeployed" }, async ({ event, context }) => {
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
