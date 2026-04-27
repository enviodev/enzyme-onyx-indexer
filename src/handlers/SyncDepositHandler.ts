import { SyncDepositHandler } from "generated";

SyncDepositHandler.AssetSet.handler(async ({ event, context }) => {
  context.SyncDepositHandler_AssetSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    asset: event.params.asset,
  });
});

SyncDepositHandler.Deposit.handler(async ({ event, context }) => {
  context.SyncDepositHandler_Deposit.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    depositor: event.params.depositor,
    assetAmount: event.params.assetAmount,
    sharesAmount: event.params.sharesAmount,
    referrer: event.params.referrer,
  });
});

SyncDepositHandler.DepositorAllowlistSet.handler(async ({ event, context }) => {
  context.SyncDepositHandler_DepositorAllowlistSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    list: event.params.list,
  });
});

SyncDepositHandler.Initialized.handler(async ({ event, context }) => {
  context.SyncDepositHandler_Initialized.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    version: event.params.version,
  });
});

SyncDepositHandler.MaxSharePriceStalenessSet.handler(async ({ event, context }) => {
  context.SyncDepositHandler_MaxSharePriceStalenessSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    maxStaleness: event.params.maxStaleness,
  });
});
