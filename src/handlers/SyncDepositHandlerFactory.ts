import { SyncDepositHandlerFactory } from "generated";

SyncDepositHandlerFactory.ImplementationSet.handler(async ({ event, context }) => {
  context.SyncDepositHandlerFactory_ImplementationSet.set({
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

SyncDepositHandlerFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addSyncDepositHandler(event.params.proxy);
});

SyncDepositHandlerFactory.ProxyDeployed.handler(async ({ event, context }) => {
  context.SyncDepositHandlerFactory_ProxyDeployed.set({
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
