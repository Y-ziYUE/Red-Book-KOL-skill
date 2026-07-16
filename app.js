const pages = document.querySelectorAll('.page');
const navItems = document.querySelectorAll('[data-page]');
const crumb = document.querySelector('#crumb');
const toast = document.querySelector('#toast');
const pageNames = { overview: '总览', brief: '产品 Brief', outreach: '沟通话术模板', review: '内容审核', assets: '投流素材库', settings: '设置' };
const templates = {
  invite: `你好，创作者昵称～我们是艾兰得灵芝蛋白粉品牌团队，关注到你的内容风格很贴近日常生活，也很适合和大家分享营养补充的小习惯。\n\n本次希望邀请你在小红书创作一篇生活分享 / 科普内容。产品为艾兰得灵芝蛋白粉，核心信息包括：90% 蛋白含量，药食同源食材与维生素矿物质等共 28 种营养素。\n\n合作内容需在样品签收后 5 个工作日内交稿，发布前提供标题、正文、图片 / 视频与标签供我们审核；笔记默认授权品牌用于小红书信息流投放，并需保留 365 天。\n\n如果你愿意了解合作细节，欢迎回复我～`,
  sample: `你好，创作者昵称～灵芝蛋白粉样品已寄出，辛苦签收后在 5 个工作日内提交完整笔记初稿。\n\n初稿请包含：标题、正文、图片 / 视频、话题标签。标题请避免直接出现品牌名；封面也不需突出产品包装，可先从父母日常营养、早餐或生活分享场景切入。\n\n产品卖点请以自己的表达呈现：90% 蛋白含量、药食同源 + 复合维生素的营养组合，以及 28 种营养素。提交后我们会尽快反馈审核建议，谢谢！`,
  review: `你好，创作者昵称～感谢提交初稿，我们已完成第一轮审核。\n\n需要请你协助确认 / 调整：\n1. 标题与封面不直接出现品牌名或明显产品包装；\n2. 产品信息统一为：90% 蛋白含量，药食同源食材与维生素矿物质等共 28 种营养素；\n3. 删除可能被理解为治疗、保证效果或绝对化的表达，改为日常营养补充和生活方式分享；\n4. 补充完整标签。\n\n修改完成后回复此消息即可，我们会尽快复审。`,
  publish: `你好，创作者昵称～内容已审核通过，可以按约定发布啦。\n\n发布后请将笔记链接发给我们，并协助维护评论区：积极回复与产品相关的真实提问；如有不了解的内容可及时询问 PR；请避免明显、无内容的刷评，并按约定保留笔记 365 天。\n\n感谢你的认真创作，期待这篇内容被更多有营养补充需求的人看到！`
};
let activeTemplate = 'invite';
const templateText = document.querySelector('#templateText');
function notify(message) { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); }
function goTo(page) { pages.forEach(p => p.classList.toggle('active-page', p.id === page)); document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page)); crumb.textContent = pageNames[page]; window.scrollTo({ top: 0, behavior: 'smooth' }); document.querySelector('.sidebar').classList.remove('open'); }
navItems.forEach(item => item.addEventListener('click', () => item.dataset.page && goTo(item.dataset.page)));
templateText.value = templates.invite;
document.querySelectorAll('.template-tab').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('.template-tab').forEach(t => t.classList.remove('active')); tab.classList.add('active'); activeTemplate = tab.dataset.template; document.querySelector('#templateName').textContent = tab.textContent; templateText.value = templates[activeTemplate]; }));
document.querySelector('#copyTemplate').addEventListener('click', async () => { await navigator.clipboard.writeText(templateText.value); notify('小红书沟通话术已复制'); });
document.querySelector('#saveTemplate').addEventListener('click', () => { templates[activeTemplate] = templateText.value; notify('话术模板已保存'); });
document.querySelector('#resetTemplate').addEventListener('click', () => { templateText.value = templates[activeTemplate]; notify('已恢复默认内容'); });
document.querySelector('#copyBrief').addEventListener('click', async () => { await navigator.clipboard.writeText('艾兰得灵芝蛋白粉：90%蛋白含量；药食同源食材与维生素矿物质等共28种营养素；小红书内容需先审核，避免医疗功效或绝对化承诺。'); notify('产品 Brief 已复制'); });
function allChecksDone() { return [...document.querySelectorAll('.checklist input')].every(input => input.checked); }
document.querySelector('#approveContent').addEventListener('click', () => { if (!allChecksDone()) return notify('请完成全部审核清单后再通过'); document.querySelector('.review-status').textContent = '已通过'; document.querySelector('.review-status').style.background = '#e8f5e3'; document.querySelector('.review-status').style.color = '#528331'; notify('内容已审核通过，等待发布'); });
document.querySelector('#approveAll').addEventListener('click', () => { document.querySelectorAll('.checklist input').forEach(input => input.checked = true); notify('审核清单已全部勾选'); });
document.querySelector('#requestChanges').addEventListener('click', () => { goTo('outreach'); activeTemplate = 'review'; document.querySelectorAll('.template-tab').forEach(t => t.classList.toggle('active', t.dataset.template === 'review')); document.querySelector('#templateName').textContent = '审核修改反馈'; templateText.value = templates.review; notify('已打开审核修改话术'); });
document.querySelector('#uploadAsset').addEventListener('click', () => notify('素材上传入口已准备好：仅添加已获授权的内容')); document.querySelector('#addAsset').addEventListener('click', () => notify('请上传已获得品牌投流授权的素材')); document.querySelector('#saveSettings').addEventListener('click', () => notify('设置已保存：1 家店铺，小红书为默认渠道')); document.querySelector('#mobileMenu').addEventListener('click', () => document.querySelector('.sidebar').classList.toggle('open'));
