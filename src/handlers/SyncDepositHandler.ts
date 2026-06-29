import { indexer } from "envio";

indexer.onEvent({ contract: "SyncDepositHandler", event: "AssetSet" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "SyncDepositHandler", event: "Deposit" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "SyncDepositHandler", event: "DepositorAllowlistSet" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "SyncDepositHandler", event: "Initialized" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "SyncDepositHandler", event: "MaxSharePriceStalenessSet" }, async ({ event, context }) => {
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
