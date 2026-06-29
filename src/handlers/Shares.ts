import { indexer } from "envio";

indexer.onEvent({ contract: "Shares", event: "AdminAdded" }, async ({ event, context }) => {
  context.Shares_AdminAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    admin: event.params.admin,
  });
});

indexer.onEvent({ contract: "Shares", event: "AdminRemoved" }, async ({ event, context }) => {
  context.Shares_AdminRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    admin: event.params.admin,
  });
});

indexer.onEvent({ contract: "Shares", event: "Approval" }, async ({ event, context }) => {
  context.Shares_Approval.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    owner: event.params.owner,
    spender: event.params.spender,
    value: event.params.value,
  });
});

indexer.onEvent({ contract: "Shares", event: "AssetWithdrawn" }, async ({ event, context }) => {
  context.Shares_AssetWithdrawn.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    caller: event.params.caller,
    asset: event.params.asset,
    to: event.params.to,
    amount: event.params.amount,
  });
});

indexer.onEvent({ contract: "Shares", event: "DepositHandlerAdded" }, async ({ event, context }) => {
  context.Shares_DepositHandlerAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    depositHandler: event.params.depositHandler,
  });
});

indexer.onEvent({ contract: "Shares", event: "DepositHandlerRemoved" }, async ({ event, context }) => {
  context.Shares_DepositHandlerRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    depositHandler: event.params.depositHandler,
  });
});

indexer.onEvent({ contract: "Shares", event: "FeeHandlerSet" }, async ({ event, context }) => {
  context.Shares_FeeHandlerSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    feeHandler: event.params.feeHandler,
  });
});

indexer.onEvent({ contract: "Shares", event: "Initialized" }, async ({ event, context }) => {
  context.Shares_Initialized.set({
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

indexer.onEvent({ contract: "Shares", event: "OwnershipTransferStarted" }, async ({ event, context }) => {
  context.Shares_OwnershipTransferStarted.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    previousOwner: event.params.previousOwner,
    newOwner: event.params.newOwner,
  });
});

indexer.onEvent({ contract: "Shares", event: "OwnershipTransferred" }, async ({ event, context }) => {
  context.Shares_OwnershipTransferred.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    previousOwner: event.params.previousOwner,
    newOwner: event.params.newOwner,
  });
});

indexer.onEvent({ contract: "Shares", event: "RedeemHandlerAdded" }, async ({ event, context }) => {
  context.Shares_RedeemHandlerAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    redeemHandler: event.params.redeemHandler,
  });
});

indexer.onEvent({ contract: "Shares", event: "RedeemHandlerRemoved" }, async ({ event, context }) => {
  context.Shares_RedeemHandlerRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    redeemHandler: event.params.redeemHandler,
  });
});

indexer.onEvent({ contract: "Shares", event: "SharesTransferValidatorSet" }, async ({ event, context }) => {
  context.Shares_SharesTransferValidatorSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    validator: event.params.validator,
  });
});

indexer.onEvent({ contract: "Shares", event: "Transfer" }, async ({ event, context }) => {
  context.Shares_Transfer.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    from: event.params.from,
    to: event.params.to,
    value: event.params.value,
  });
});

indexer.onEvent({ contract: "Shares", event: "ValuationHandlerSet" }, async ({ event, context }) => {
  context.Shares_ValuationHandlerSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    valuationHandler: event.params.valuationHandler,
  });
});

indexer.onEvent({ contract: "Shares", event: "ValueAssetSet" }, async ({ event, context }) => {
  context.Shares_ValueAssetSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    valueAsset: event.params.valueAsset,
  });
});
