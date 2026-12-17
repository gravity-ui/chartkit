import {CHARTKIT_ERROR_CODE} from '../../../libs';
import {data} from '../mocks/line';
import {prepareData} from '../renderer/helpers/prepare-data';
import {ConfigOptions} from '../renderer/helpers/types';

describe('plugins/highcharts/helpers', () => {
    describe('prepareData', () => {
        it('should not throw an error', () => {
            expect(() => prepareData(data.data, data.config)).not.toThrowError();
        });

        it('should throw an error', () => {
            const configWithLinesLimit: Partial<ConfigOptions> = {
                ...data.config,
                linesLimit: 1,
            };
            expect(() => prepareData(data.data, configWithLinesLimit)).toThrowError();
        });

        it('should throw a no-data error with a message key', () => {
            expect(() => prepareData({graphs: []}, data.config)).toThrowError(
                expect.objectContaining({
                    code: CHARTKIT_ERROR_CODE.NO_DATA,
                    message: 'No data',
                    messageKey: 'label_no-data',
                }),
            );
        });
    });
});
