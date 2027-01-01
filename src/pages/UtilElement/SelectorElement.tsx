import { Box, Pagination, Typography } from '@mui/material';
import { useState } from 'react';
import CssBreadcrumbs from 'src/components/Breadcrumb/CssBreadcrumbs';
import CssSelector, { CssSelectItem } from 'src/components/Selector/CssSelector';
import MultipleSelector from 'src/components/Selector/MultipleSelector';
import { ROUTE } from 'src/configs/layout';
import { usePagination } from 'src/hooks/use-pagination';
import useLocalTranslate from 'src/hooks/useLocalTranslate';

const NETWORKS = [
  { id: '56', name: 'BSC', isMainnet: true },
  { id: '97', name: 'BSC', isMainnet: false },
];

export default function MultipleSelectorElement() {
  const { t } = useLocalTranslate();

  const ItemList = Array(105)
    .fill(0)
    .map((_, index) => ({
      id: `item${index + 1}`,
      label: `${t('thItem', { item: (index + 1).toString() })}`,
    }));

  const { data, jump, maxPage, currentPage } = usePagination(ItemList);
  function onPageChange(page: number) {
    jump(page);
  }

  const NetworkList = NETWORKS.map(({ id, name, isMainnet }) => ({
    id,
    label: t(isMainnet ? 'mainnet' : 'testnet', { network: name }),
  }));
  const [network, setNetwork] = useState(NetworkList[0]);
  function onChooseItem(_: React.MouseEvent<HTMLLIElement, MouseEvent>, item: CssSelectItem) {
    setNetwork(item);
  }

  return (
    <>
      <CssBreadcrumbs
        configs={[{ label: t('utils'), link: ROUTE.UTILS }, { label: t('multipleSelector') }]}
        mb={2}
      />
      <Box>
        <Typography sx={{ marginBottom: 1 }}>{t('multipleSelector')}</Typography>
        <MultipleSelector
          items={data}
          Component={{
            start: (
              <Pagination
                page={currentPage}
                count={maxPage}
                showFirstButton
                showLastButton
                onChange={(_, page) => onPageChange(page)}
              />
            ),
          }}
        />
      </Box>
      <Box mt={2}>
        <Typography sx={{ marginBottom: 1 }}>{t('cssSelector')}</Typography>
        <CssSelector<CssSelectItem>
          items={NetworkList}
          value={network.label}
          events={{ onChooseItem: onChooseItem }}
        />
      </Box>
    </>
  );
}
