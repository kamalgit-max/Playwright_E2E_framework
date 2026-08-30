import { test as base, expect } from '@playwright/test';
import { pages } from '../objectmanage_UI/pages';

type MyFixtures = {
    pp: pages;
};

export const test = base.extend<MyFixtures>({

    pp: async ({ page }, use) => {

        const pp = new pages(page);

        await use(pp);
    }

});

export { expect };