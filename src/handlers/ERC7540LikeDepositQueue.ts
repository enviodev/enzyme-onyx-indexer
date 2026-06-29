import { indexer } from "envio";

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "AllowedControllerAdded" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_AllowedControllerAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    controller: event.params.controller,
  });
});

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "AllowedControllerRemoved" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_AllowedControllerRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    controller: event.params.controller,
  });
});

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "AssetSet" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_AssetSet.set({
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

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "Deposit" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_Deposit.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    sender: event.params.sender,
    owner: event.params.owner,
    assets: event.params.assets,
    shares: event.params.shares,
  });
});

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "DepositControllerExternalAllowlistSet" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositControllerExternalAllowlistSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    allowlist: event.params.allowlist,
  });
});

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "DepositMinRequestDurationSet" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositMinRequestDurationSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    minRequestDuration: event.params.minRequestDuration,
  });
});

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "DepositRequest" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositRequest.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    controller: event.params.controller,
    owner: event.params.owner,
    requestId: event.params.requestId,
    sender: event.params.sender,
    assets: event.params.assets,
  });
});

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "DepositRequestCanceled" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositRequestCanceled.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    requestId: event.params.requestId,
  });
});

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "DepositRequestExecuted" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositRequestExecuted.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    requestId: event.params.requestId,
    sharesAmount: event.params.sharesAmount,
  });
});

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "DepositRequestReferred" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositRequestReferred.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    requestId: event.params.requestId,
    referrer: event.params.referrer,
  });
});

indexer.onEvent({ contract: "ERC7540LikeDepositQueue", event: "DepositRestrictionSet" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositRestrictionSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    restriction: event.params.restriction,
  });
});
