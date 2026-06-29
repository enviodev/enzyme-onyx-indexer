import { indexer } from "envio";

indexer.onEvent({ contract: "AccountERC20TrackerFactory", event: "ImplementationSet" }, async ({ event, context }) => {
  context.AccountERC20TrackerFactory_ImplementationSet.set({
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

indexer.contractRegister({ contract: "AccountERC20TrackerFactory", event: "ProxyDeployed" }, async ({ event, context }) => {
  context.chain.AccountERC20Tracker.add(event.params.proxy);
});

indexer.onEvent({ contract: "AccountERC20TrackerFactory", event: "ProxyDeployed" }, async ({ event, context }) => {
  context.AccountERC20TrackerFactory_ProxyDeployed.set({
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
